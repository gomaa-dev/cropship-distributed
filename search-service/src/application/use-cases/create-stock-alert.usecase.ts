import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/modules/database/prisma.service';

import { ProductNotFoundException } from '../../domain/exceptions/product.exceptions';

import { CreateStockAlertDto } from '../../application/dtos/create-stock-alert.dto';
import type { IStockAlertRepository } from '../../domain/contracts/stock-alert.repository.interface';
import {
  DuplicateStockAlertException,
  MaxStockAlertsExceededException,
  ProductInStockException,
} from '../../domain/exceptions/search.exceptions';
import { StockAlert } from '../../domain/aggregates/stock-alert.aggregate';

@Injectable()
export class CreateStockAlertUseCase {
  constructor(
    @Inject('IStockAlertRepository')
    private readonly repository: IStockAlertRepository,
    private readonly prisma: PrismaService,
  ) {}

  async execute(dto: CreateStockAlertDto, userId: string): Promise<StockAlert> {
    const customer = await this.prisma.customerEntity.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!customer) {
      throw new NotFoundException(`Customer profile for user ${userId} not found`);
    }
    const customerId = customer.id;

    // 1. Validate product exists and is out of stock
    const product = await this.prisma.productEntity.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new ProductNotFoundException(dto.productId);
    }

    if (product.currentStock > 0) {
      throw new ProductInStockException();
    }

    // 2. Check max limit (20)
    const count = await this.repository.countByCustomerId(customerId);
    if (count >= 20) {
      throw new MaxStockAlertsExceededException({ count, maxLimit: 20 });
    }

    // 3. Check for duplicates
    // Repository save will throw on unique constraint violation, but we can check explicitly
    // Actually, unique constraint @@unique([customerId, productId]) will handle it.

    // 4. Create aggregate
    const stockAlert = StockAlert.create({
      customerId,
      productId: dto.productId,
    });

    try {
      await this.repository.save(stockAlert);
    } catch (error) {
      const err = error as Prisma.PrismaClientKnownRequestError;
      if (err.code === 'P2002') {
        throw new DuplicateStockAlertException();
      }
      throw error;
    }

    return stockAlert;
  }
}



