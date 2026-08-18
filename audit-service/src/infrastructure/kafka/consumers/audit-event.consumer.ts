import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { RecordCriticalAuditUseCase } from '../../../application/use-cases/record-critical-audit.use-case';
import { RecordSecurityAuditUseCase } from '../../../application/use-cases/record-security-audit.use-case';
import { RecordActivityLogUseCase } from '../../../application/use-cases/record-activity-log.use-case';

@Controller()
export class AuditEventConsumer {
  constructor(
    private readonly recordCritical: RecordCriticalAuditUseCase,
    private readonly recordSecurity: RecordSecurityAuditUseCase,
    private readonly recordActivity: RecordActivityLogUseCase
  ) {}

  @EventPattern('cropship.user.registered')
  async handleUserRegistered(@Payload() message: any) {
    await this.recordActivity.execute(message);
  }

  @EventPattern('cropship.user.password-changed')
  async handlePasswordChanged(@Payload() message: any) {
    await this.recordSecurity.execute(message);
  }

  @EventPattern('cropship.user.login')
  async handleUserLogin(@Payload() message: any) {
    await this.recordSecurity.execute(message);
  }

  @EventPattern('cropship.user.deactivated')
  async handleUserDeactivated(@Payload() message: any) {
    await this.recordSecurity.execute(message);
  }

  @EventPattern('cropship.order.created')
  async handleOrderCreated(@Payload() message: any) {
    await this.recordCritical.execute(message);
  }
  
  @EventPattern('cropship.order.delivered')
  async handleOrderDelivered(@Payload() message: any) {
    await this.recordActivity.execute(message);
  }

  @EventPattern('cropship.payment.succeeded')
  async handlePaymentSucceeded(@Payload() message: any) {
    await this.recordCritical.execute(message);
  }

  @EventPattern('cropship.payment.failed')
  async handlePaymentFailed(@Payload() message: any) {
    await this.recordSecurity.execute(message);
  }

  @EventPattern('cropship.supplier.created')
  async handleSupplierCreated(@Payload() message: any) {
    await this.recordActivity.execute(message);
  }

  @EventPattern('cropship.admin.case-escalated')
  async handleAdminCaseEscalated(@Payload() message: any) {
    await this.recordCritical.execute(message);
  }
}
