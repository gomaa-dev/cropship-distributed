import { Injectable } from '@nestjs/common';

import { Money } from '@shared/domain/value-object/money.vo';
import { UserId } from '@shared/domain/value-object/user-id.vo';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { IPromoCodeRepository } from '../../domain/contracts/promo-code.repository.interface';
import { IPromoUsageRepository } from '../../domain/contracts/promo-usage.repository.interface';
import {
  PromoCodeExhaustedException,
  PromoCodeNotFoundException,
} from '../../domain/exceptions/promotion.exceptions';
import { PromoUsage } from '../../domain/aggregates/promo-usage.entity';
import { PromoCodeValue } from '../../domain/value-objects';
import { PromoUsagePersistenceMapper } from '../../infrastructure/persistence/mappers/promo-usage-persistence.mapper';
import { RedeemPromoCommand } from '../commands/redeem-promo.command';

@Injectable()
export class RedeemPromoCodeUseCase {
  constructor(
    private readonly promoCodeRepository: IPromoCodeRepository,
    private readonly usageRepository: IPromoUsageRepository,
    private readonly prisma: PrismaService,
  ) {}

  async execute(command: RedeemPromoCommand): Promise<void> {
    const promoCode = await this.promoCodeRepository.findByCode(
      PromoCodeValue.fromString(command.code),
    );
    if (!promoCode) {
      throw new PromoCodeNotFoundException({ code: command.code });
    }

    const customerUsageCount = await this.usageRepository.countByCustomerId(
      promoCode.id,
      UserId.fromString(command.customerId),
    );

    // 1. Domain Validation
    promoCode.validateForOrder({
      orderTotal: Money.fromCents(command.orderTotalBefore, command.currency),
      customerId: command.customerId,
      customerUsageCount,
      isFirstOrder: command.isFirstOrder,
      now: new Date(),
    });

    // 2. Prepare redemption data
    const appliedAmount = Money.fromCents(command.appliedAmount, command.currency);
    const usage = PromoUsage.create({
      promoCodeId: promoCode.id,
      orderId: command.orderId,
      customerId: command.customerId,
      discountType: promoCode.discount.type,
      discountValue: BigInt(promoCode.discount.value),
      discountApplied: appliedAmount,
      orderTotalBefore: Money.fromCents(command.orderTotalBefore, command.currency),
      orderTotalAfter: Money.fromCents(command.orderTotalAfter, command.currency),
      ipAddress: command.ipAddress,
      userAgent: command.userAgent,
    });

    // 3. Atomic Increment & Usage Creation in Transaction
    await this.prisma.$transaction(async (tx) => {
      // Check limits again within transaction for safety
      const latestCode = await tx.promoCodeEntity.findUnique({
        where: { id: promoCode.id.value },
        select: { currentUsageCount: true, maxUsesTotal: true, version: true },
      });

      if (!latestCode) throw new PromoCodeNotFoundException({ code: command.code });

      if (
        latestCode.maxUsesTotal !== null &&
        latestCode.currentUsageCount >= latestCode.maxUsesTotal
      ) {
        throw new PromoCodeExhaustedException({ code: command.code });
      }

      // Update usage count
      await tx.promoCodeEntity.update({
        where: { id: promoCode.id.value, version: latestCode.version },
        data: {
          currentUsageCount: { increment: 1 },
          version: { increment: 1 },
        },
      });

      // Create usage record
      const {
        promoCode: _,
        order: __,
        ...usageData
      } = PromoUsagePersistenceMapper.toPersistence(usage);
      await tx.promoUsageEntity.create({ data: usageData });

      // Handle events
      promoCode.incrementUsage(command.orderId, command.customerId, appliedAmount);
      const events = promoCode.pullEvents();

      if (events.length > 0) {
        await tx.outboxEntity.createMany({
          data: events.map((event) => ({
            aggregateId: event.aggregateId,
            aggregateType: 'promoCodeEntity',
            type: event.constructor.name,
            payload: JSON.stringify(event),
            status: 'PENDING',
            occurredAt: event.occurredAt,
          })),
        });
      }
    });
  }
}

