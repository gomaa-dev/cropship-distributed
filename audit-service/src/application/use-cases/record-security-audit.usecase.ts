import { Injectable, Logger } from '@nestjs/common';

import { IGeoIpGateway } from '../../domain/contracts/geoip.gateway.interface';
import { ISecurityAuditRepository } from '../../domain/contracts/security-audit.repository.interface';
import { SecurityAudit } from '../../domain/aggregates/security-audit.aggregate';
import { IpAddress } from '../../domain/value-objects/ip-address.vo';
import { RecordSecurityAuditCommand } from '../commands/record-security-audit.command';

@Injectable()
export class RecordSecurityAuditUseCase {
  private readonly logger = new Logger(RecordSecurityAuditUseCase.name);

  constructor(
    private readonly repository: ISecurityAuditRepository,
    private readonly geoIpGateway: IGeoIpGateway,
  ) {}

  async execute(command: RecordSecurityAuditCommand): Promise<void> {
    this.logger.debug({ userId: command.userId }, `Recording security audit for user ${command.userId}`);

    const ip = IpAddress.create(command.ipAddress);

    // Enrich with geolocation
    const geolocation = await this.geoIpGateway.resolve(ip);

    const audit = SecurityAudit.create({
      ...command,
      ipAddress: ip,
      userAgent: command.userAgent,
      geolocation: geolocation || undefined,
    });

    await this.repository.save(audit);
  }

  async executeMany(commands: RecordSecurityAuditCommand[]): Promise<void> {
    this.logger.debug(`Recording batch of ${commands.length} security audits`);

    const audits = await Promise.all(
      commands.map(async (command) => {
        const ip = IpAddress.create(command.ipAddress);
        const geolocation = await this.geoIpGateway.resolve(ip);
        return SecurityAudit.create({
          ...command,
          ipAddress: ip,
          userAgent: command.userAgent,
          geolocation: geolocation || undefined,
        });
      })
    );

    await this.repository.saveMany(audits);
  }
}

