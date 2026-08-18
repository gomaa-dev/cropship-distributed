import { Controller, Inject } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { IUserRepository } from '../../domain/contracts/user.repository.interface';

@Controller()
export class UserKafkaController {
  constructor(
    @Inject('USER_REPOSITORY') private readonly userRepo: IUserRepository,
  ) {}

  @EventPattern('cropship.auth.login-success')
  async handleLoginSuccess(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    const user = await this.userRepo.findById(payload.userId);
    if (user) {
      // user.recordSuccessfulLogin(payload.ipAddress || '0.0.0.0'); // REFACTORED: Moved to UserSecurityEntity
      await this.userRepo.save(user);
    }
  }

  @EventPattern('cropship.auth.login-failed')
  async handleLoginFailed(@Payload() data: any) {
    const payload = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : data;
    const user = await this.userRepo.findByEmail(payload.email);
    if (user) {
      // user.recordFailedLogin(); // REFACTORED: Moved to UserSecurityEntity
      await this.userRepo.save(user);
    }
  }
}


