import { Inject, Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import type Redis from 'ioredis';
import { ExceptionParser } from '@shared/common/utils/pagination/utils/exception-parser.util';

interface CircuitState {
  state: 'closed' | 'open' | 'half-open';
  failures: number;
  lastFailureTime: number;
  lastStateChange: number;
}

@Injectable()
export class CircuitBreakerService implements OnModuleDestroy {
  private readonly logger = new Logger(CircuitBreakerService.name);

  private readonly REDIS_KEY_PREFIX = 'circuit_breaker:';
  private readonly FAILURE_THRESHOLD = 10;
  private readonly HALF_OPEN_AFTER_MS = 30000; // 30 seconds
  private readonly FAILURE_WINDOW_MS = 60000; // 1 minute
  private readonly STATE_TTL = 3600; // 1 hour

  // Local cache to reduce Redis calls
  private stateCache: Map<string, { state: CircuitState; cachedAt: number }> = new Map();
  private readonly CACHE_TTL_MS = 1000; // Cache for 1 second

  // Lua scripts for atomic operations
  private recordFailureScript: string;
  private recordSuccessScript: string;
  private getStateScript: string;

  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {
    this.initializeLuaScripts();
  }

  onModuleDestroy() {
    this.stateCache.clear();
  }

  /**
   * Initialize Lua scripts for atomic operations
   */
  private initializeLuaScripts() {
    // Atomic failure recording with state transitions
    this.recordFailureScript = `
	      local key = KEYS[1]
	      local threshold = tonumber(ARGV[1])
	      local window = tonumber(ARGV[2])
	      local ttl = tonumber(ARGV[3])
	      local now = tonumber(ARGV[4])
	      
	      local state = redis.call('GET', key)
	      local data
	      
	      if state then
	        data = cjson.decode(state)
	      else
	        data = {
	          state = 'closed',
	          failures = 0,
	          lastFailureTime = 0,
	          lastStateChange = now
	        }
	      end
	      
	      -- Reset failures if outside window
	      if now - data.lastFailureTime > window then
	        data.failures = 0
	      end
	      
	      data.failures = data.failures + 1
	      data.lastFailureTime = now
	      
	      -- State transitions
	      if data.state == 'closed' and data.failures >= threshold then
	        data.state = 'open'
	        data.lastStateChange = now
	      elseif data.state == 'half-open' then
	        data.state = 'open'
	        data.lastStateChange = now
	      end
	      
	      redis.call('SET', key, cjson.encode(data), 'EX', ttl)
	      return cjson.encode(data)
	    `;

    // Atomic success recording with state transitions
    this.recordSuccessScript = `
	      local key = KEYS[1]
	      local window = tonumber(ARGV[1])
	      local ttl = tonumber(ARGV[2])
	      local now = tonumber(ARGV[3])
	      
	      local state = redis.call('GET', key)
	      local data
	      
	      if state then
	        data = cjson.decode(state)
	      else
	        data = {
	          state = 'closed',
	          failures = 0,
	          lastFailureTime = 0,
	          lastStateChange = now
	        }
	      end
	      
	      if data.state == 'half-open' then
	        -- HALF-OPEN -> CLOSED (test passed)
	        data.state = 'closed'
	        data.failures = 0
	        data.lastFailureTime = 0
	        data.lastStateChange = now
	      elseif data.state == 'closed' and now - data.lastFailureTime > window then
	        -- Decay failures on success
	        data.failures = math.max(0, data.failures - 1)
	      end
	      
	      redis.call('SET', key, cjson.encode(data), 'EX', ttl)
	      return cjson.encode(data)
	    `;

    // Atomic state retrieval with auto-transition to half-open
    this.getStateScript = `
	      local key = KEYS[1]
	      local halfOpenAfter = tonumber(ARGV[1])
	      local ttl = tonumber(ARGV[2])
	      local now = tonumber(ARGV[3])
	      
	      local state = redis.call('GET', key)
	      local data
	      
	      if state then
	        data = cjson.decode(state)
	        
	        -- Auto-transition open -> half-open
	        if data.state == 'open' and now - data.lastStateChange > halfOpenAfter then
	          data.state = 'half-open'
	          data.lastStateChange = now
	          redis.call('SET', key, cjson.encode(data), 'EX', ttl)
	        end
	      else
	        data = {
	          state = 'closed',
	          failures = 0,
	          lastFailureTime = 0,
	          lastStateChange = now
	        }
	        redis.call('SET', key, cjson.encode(data), 'EX', ttl)
	      end
	      
	      return cjson.encode(data)
	    `;
  }

  /**
   * Check if circuit breaker is open for a service
   */
  async isOpen(serviceName = 'default'): Promise<boolean> {
    const state = await this.getState(serviceName);
    return state.state === 'open';
  }

  /**
   * Get current circuit breaker state (with caching)
   */
  async getState(serviceName = 'default'): Promise<CircuitState> {
    // Check cache first
    const cached = this.stateCache.get(serviceName);
    if (cached && Date.now() - cached.cachedAt < this.CACHE_TTL_MS) {
      return cached.state;
    }

    // Execute Lua script atomically
    const key = this.getRedisKey(serviceName);
    const result = (await this.redis.eval(
      this.getStateScript,
      1,
      key,
      this.HALF_OPEN_AFTER_MS,
      this.STATE_TTL,
      Date.now(),
    )) as string;

    const state: CircuitState = JSON.parse(result);

    // Update cache
    this.stateCache.set(serviceName, { state, cachedAt: Date.now() });

    return state;
  }

  /**
   * Record a failure - ATOMIC operation, safe at high concurrency
   */
  async recordFailure(serviceName = 'default'): Promise<void> {
    const key = this.getRedisKey(serviceName);

    try {
      const result = (await this.redis.eval(
        this.recordFailureScript,
        1,
        key,
        this.FAILURE_THRESHOLD,
        this.FAILURE_WINDOW_MS,
        this.STATE_TTL,
        Date.now(),
      )) as string;

      const state: CircuitState = JSON.parse(result);

      // Invalidate cache
      this.invalidateCache(serviceName);

      // Log state changes
      if (state.state === 'open' && state.failures === this.FAILURE_THRESHOLD) {
        this.logger.warn({
          msg: 'Circuit breaker opened due to failures',
          serviceName,
          failures: state.failures,
          threshold: this.FAILURE_THRESHOLD,
        });
      }
    } catch (error) {
      this.logger.error(
        {
          serviceName,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to record failure',
      );
    }
  }

  /**
   * Record a success - ATOMIC operation, safe at high concurrency
   */
  async recordSuccess(serviceName = 'default'): Promise<void> {
    const key = this.getRedisKey(serviceName);

    try {
      await this.redis.eval(
        this.recordSuccessScript,
        1,
        key,
        this.FAILURE_WINDOW_MS,
        this.STATE_TTL,
        Date.now(),
      );

      // Invalidate cache
      this.invalidateCache(serviceName);

      // Log state changes can be added here if needed
    } catch (error) {
      this.logger.error(
        {
          serviceName,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to record success',
      );
    }
  }

  /**
   * Execute a function through the circuit breaker
   */
  async execute<T>(fn: () => Promise<T>, serviceName = 'default'): Promise<T> {
    const state = await this.getState(serviceName);

    // Block if circuit is open
    if (state.state === 'open') {
      this.logger.warn({
        msg: 'Circuit breaker prevented execution',
        serviceName,
        state: state.state,
      });
      throw new Error(`Circuit breaker is open for service: ${serviceName}`);
    }

    // Allow execution (closed or half-open)
    try {
      const result = await fn();
      await this.recordSuccess(serviceName);
      return result;
    } catch (error) {
      await this.recordFailure(serviceName);
      throw error;
    }
  }

  /**
   * Manually reset a circuit breaker - ATOMIC operation
   */
  async reset(serviceName = 'default'): Promise<void> {
    const key = this.getRedisKey(serviceName);
    const state: CircuitState = {
      state: 'closed',
      failures: 0,
      lastFailureTime: 0,
      lastStateChange: Date.now(),
    };

    await this.redis.set(key, JSON.stringify(state), 'EX', this.STATE_TTL);

    this.invalidateCache(serviceName);

    this.logger.log({
      msg: 'Circuit breaker manually reset',
      serviceName,
    });
  }

  async getAllStates(): Promise<Map<string, CircuitState>> {
    const pattern = `${this.REDIS_KEY_PREFIX}*`;
    const states = new Map<string, CircuitState>();

    // Use SCAN instead of KEYS for production safety
    let cursor = '0';
    do {
      const [newCursor, keys] = await this.redis.scan(cursor, 'MATCH', pattern, 'COUNT', 100);
      cursor = newCursor;

      for (const key of keys) {
        const serviceName = key.replace(this.REDIS_KEY_PREFIX, '');
        const stateStr = await this.redis.get(key);
        if (stateStr) {
          states.set(serviceName, JSON.parse(stateStr));
        }
      }
    } while (cursor !== '0');

    // Ensure all known default services are populated
    const defaultServices = ['firebase.push', 'whatsapp.meta', 'twilio.sms', 'sendgrid.email'];
    for (const service of defaultServices) {
      if (!states.has(service)) {
        states.set(service, {
          state: 'closed',
          failures: 0,
          lastFailureTime: 0,
          lastStateChange: Date.now(),
        });
      }
    }

    return states;
  }

  // ============================================================================
  // Private Helper Methods
  // ============================================================================

  private getRedisKey(serviceName: string): string {
    return `${this.REDIS_KEY_PREFIX}${serviceName}`;
  }

  private invalidateCache(serviceName: string): void {
    this.stateCache.delete(serviceName);
  }
}
