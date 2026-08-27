import { Injectable } from '@nestjs/common';
import { OutboxService } from '@shared/infra/outbox/outbox.service';

@Injectable()
export class AuthLoggerService {
  constructor(private readonly outboxService: OutboxService) {}

  async logLogin(userId: string, ip?: string, userAgent?: string): Promise<void> {
    await this.outboxService.saveEvent(null, 'Auth', userId, 'LoginEvent', 'auth-service', { ip, userAgent });
  }

  async logFailedLogin(userId: string, reason: string, ip?: string): Promise<void> {
    await this.outboxService.saveEvent(null, 'Auth', userId, 'FailedLoginEvent', 'auth-service', { reason, ip });
  }
  
  async logFailedLoginAttempt(userId: string, reason: string, ip?: string): Promise<void> {
    await this.logFailedLogin(userId, reason, ip);
  }

  async logPasswordResetRequest(userId: string, ip?: string): Promise<void> {
    await this.outboxService.saveEvent(null, 'Auth', userId, 'PasswordResetRequestedEvent', 'auth-service', { ip });
  }

  async logAdminLoginSuccess(adminId: string, ip?: string, userAgent?: string): Promise<void> {
    await this.outboxService.saveEvent(null, 'AuthAdmin', adminId, 'AdminLoginSuccessEvent', 'auth-service', { ip, userAgent });
  }

  async logAdminLoginFailed(adminId: string, reason: string, ip?: string): Promise<void> {
    await this.outboxService.saveEvent(null, 'AuthAdmin', adminId, 'AdminLoginFailedEvent', 'auth-service', { reason, ip });
  }
}
