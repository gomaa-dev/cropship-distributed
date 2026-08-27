import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { CartId } from '@shared/domain/value-object/cart-id.vo';
import { CustomerId } from '@shared/domain/value-object/customer-id.vo';

import { ICartRepository } from '../../../domain/contracts/cart.repository.interface';
import { CartStatus } from '@shared/domain/enums/prisma-enums';
import { Cart, CartProps } from '../../../domain/aggregates/cart.aggregate';
import { CartPersistenceMapper, CartPersistenceProps } from '../../mappers/cart-persistence.mapper';
import { CartPersistenceStrategy } from '../../persistence/strategies/cart-persistence.strategy';

@Injectable()
export class CartRepository
  extends BaseRepository<Cart, CartProps, CartPersistenceProps, CartPersistenceStrategy>
  implements ICartRepository
{
  private readonly includeRelations = {
    items: {
      include: {
        product: true,
      },
    },
  } as const;

  constructor(prisma: PrismaService, strategy: CartPersistenceStrategy) {
    super(prisma, strategy, 'cartEntity');
  }

  protected trackState(cart: Cart): void {
    const persistenceProps = CartPersistenceMapper.toPersistence(cart);
    this.snapshots.set(cart, persistenceProps);
  }

  async findById(id: CartId): Promise<Cart | null> {
    const raw = await this.prisma.cartEntity.findUnique({
      where: { id: id.toString() },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const cart = CartPersistenceMapper.toDomain(raw);
    this.trackState(cart);
    return cart;
  }

  async findActiveByCustomerId(customerId: CustomerId): Promise<Cart | null> {
    const raw = await this.prisma.cartEntity.findFirst({
      where: {
        customerId: customerId.toString(),
        status: CartStatus.ACTIVE,
        deletedAt: null,
      },
      include: this.includeRelations,
    });

    if (!raw) return null;

    const cart = CartPersistenceMapper.toDomain(raw);
    this.trackState(cart);
    return cart;
  }

  async findByCustomerId(customerId: CustomerId): Promise<Cart[]> {
    const raws = await this.prisma.cartEntity.findMany({
      where: {
        customerId: customerId.toString(),
        deletedAt: null,
      },
      include: this.includeRelations,
      orderBy: { updatedAt: 'desc' },
    });

    const carts = raws.map((raw) => CartPersistenceMapper.toDomain(raw));
    carts.forEach((cart) => this.trackState(cart));
    return carts;
  }

  override async save(cart: Cart): Promise<void> {
    await super.save(cart);
  }

  protected override async getUpdateContext() {
    return [];
  }
}
