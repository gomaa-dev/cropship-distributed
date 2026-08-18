import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { OTPType } from '@shared/domain/enums';
import { BaseRepository } from '@shared/infra/persistence/base.repository';

import { IOTPRepository } from '../../../domain/contracts/otp.repository.interface';
import { OTP, OTPProps } from '../../../domain/aggregates/otp.aggregate';
import { OTPId } from '../../../domain/value-objects/otp-id.vo';

import { OTPPersistenceMapper, OTPPersistenceProps } from '../mappers/otp-persistence.mapper';
import { OTPPersistenceStrategy } from '../mappers/otp-persistence.strategy';

@Injectable()
export class OTPRepository
  extends BaseRepository<OTP, OTPProps, OTPPersistenceProps, OTPPersistenceStrategy>
  implements IOTPRepository
{
  constructor(
    prisma: PrismaService,
    strategy: OTPPersistenceStrategy,
    
  ) {
    super(prisma, strategy, 'oTPEntity');
  }

  protected trackState(otp: OTP): void {
    const persistenceProps = OTPPersistenceMapper.toPersistence(otp);
    this.snapshots.set(otp, persistenceProps);
  }

  async findById(id: OTPId): Promise<OTP | null> {
    const entity = await this.prisma.oTPEntity.findUnique({
      where: { id: id.toNumber() },
    });
    if (!entity) return null;

    const domain = OTPPersistenceMapper.toDomain(entity);
    this.trackState(domain);
    return domain;
  }

  async findByCode(identifier: string, code: string): Promise<OTP | null> {
    const otpEntity = await this.prisma.oTPEntity.findFirst({
      where: {
        code,
        identifier,
      },
    });
    if (!otpEntity) {
      return null;
    }
    const domain = OTPPersistenceMapper.toDomain(otpEntity);
    this.trackState(domain);
    return domain;
  }

  async findLatestByEmail(email: string, type: OTPType): Promise<OTP | null> {
    const otpEntity = await this.prisma.oTPEntity.findFirst({
      where: {
        identifier: email,
        type,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    if (!otpEntity) {
      return null;
    }
    const domain = OTPPersistenceMapper.toDomain(otpEntity);
    this.trackState(domain);
    return domain;
  }

  async findActiveByIdentifier(identifier: string, type: OTPType): Promise<OTP[]> {
    const entities = await this.prisma.oTPEntity.findMany({
      where: {
        identifier,
        type,
        isValid: true,
      },
    });
    return entities.map((e) => {
      const domain = OTPPersistenceMapper.toDomain(e);
      this.trackState(domain);
      return domain;
    });
  }

  override async save(otp: OTP): Promise<void> {
    await super.save(otp);
  }

  async saveMany(otps: OTP[]): Promise<void> {
    const allEvents = otps.flatMap((u) => u.pullEvents());

    await this.prisma.$transaction(async (tx) => {
      for (const otp of otps) {
        const original = this.getSnapshot(otp);
        const isNew = !original;

        if (isNew) {
          await tx.oTPEntity.create({
            data: this.strategy.toPrismaCreate(otp),
          });
        } else {
          await tx.oTPEntity.update({
            where: {
              id: otp.id.toNumber(),
              version: original.version,
            },
            data: this.strategy.toPrismaUpdateWithDiff(otp, original),
          });
        }
      }

      if (allEvents.length > 0) {
        await this.persistEvents(tx, allEvents);
      }
    });
  }

  async deleteExpired(): Promise<number> {
    const deletedCount = await this.prisma.oTPEntity.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });
    return deletedCount.count;
  }

  protected override getWhereClause(id: string, version: number): { id: number; version: number } {
    return {
      id: Number(id),
      version,
    };
  }
}

