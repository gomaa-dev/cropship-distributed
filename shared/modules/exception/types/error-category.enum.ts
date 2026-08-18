/**
 * Error categorization for retry logic and monitoring
 */
export enum ErrorCategory {
  CLIENT_ERROR = 'CLIENT_ERROR', // 4xx - user's fault
  SERVER_ERROR = 'SERVER_ERROR', // 5xx - our fault
  TRANSIENT = 'TRANSIENT', // Retryable (timeouts, rate limits)
  PERMANENT = 'PERMANENT', // Not retryable (validation, not found)
}
