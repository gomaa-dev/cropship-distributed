import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ListResult } from '@shared/common/utils/pagination/types/pagination.types';
import { PrismaUtil } from '@shared/common/utils/pagination/utils/prisma.util';
import { SupplierId } from '@supplier/domain/value-objects/supplier-id.vo';
import { UserId } from '@user/domain/value-objects/user-id.vo';
import { BaseRepository } from '@shared/infra/persistence/base.repository';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ConcurrencyException } from '@shared/modules/exception/exceptions/concurrency.exception';
import { ISupplierRepository } from '../../../domain/contracts/supplier-repository.interface';
import { Supplier, SupplierProps } from '../../../domain/aggregates/supplier.aggregate';
import { SupplierPersistenceMapper, SupplierPersistenceProps } from '../mappers/supplier-persistence.mapper';
import { SupplierPersistenceStrategy } from '../strategies/supplier-persistence.strategy';

@Injectable()
export class SupplierRepository
  extends BaseRepository<Supplier, SupplierProps, SupplierPersistenceProps, SupplierPersistenceStrategy>
  implements ISupplierRepository
{
  constructor(prisma: PrismaService, strategy: SupplierPersistenceStrategy) {
    super(prisma, strategy, 'supplierEntity');
  }

  protected trackState(supplier: Supplier): void {
    const persistenceProps = SupplierPersistenceMapper.toPersistence(supplier);
    this.snapshots.set(supplier, persistenceProps);
  }

  async findById(id: SupplierId): Promise<Supplier | null> {
    const raw = await this.prisma.supplierEntity.findUnique({
      where: { id: id.toString(), ...PrismaUtil.onlyActive() },
    });

    if (!raw) return null;

    const supplier = SupplierPersistenceMapper.toDomain(raw);
    this.trackState(supplier);
    return supplier;
  }

  async findByUserId(userId: UserId): Promise<Supplier | null> {
    const raw = await this.prisma.supplierEntity.findUnique({
      where: { userId: userId.value, ...PrismaUtil.onlyActive() },
    });

    if (!raw) return null;

    const supplier = SupplierPersistenceMapper.toDomain(raw);
    this.trackState(supplier);
    return supplier;
  }

  async saveMany(suppliers: Supplier[]): Promise<void> {
    if (suppliers.length === 0) return;

    const workUnits = suppliers.map((supplier) => ({
      supplier,
      events: supplier.pullEvents(),
      original: this.getSnapshot(supplier),
    }));

    const allEvents = workUnits.flatMap((u) => u.events);

    try {
      await this.prisma.$transaction(async (tx) => {
        for (const { supplier, original } of workUnits) {
          const isNew = !original;

          if (isNew) {
            await tx.supplierEntity.create({
              data: this.strategy.toPrismaCreate(supplier),
            });
          } else {
            const updateInput = this.strategy.toPrismaUpdateWithDiff(supplier, original);

            await tx.supplierEntity.update({
              where: {
                id: supplier.id.value,
                version: original.version,
              },
              data: updateInput,
            });
          }
        }

        if (allEvents.length > 0) {
          await this.persistEvents(tx as any, allEvents);
        }
      });

      for (const supplier of suppliers) {
        this.trackState(supplier);
      }
    } catch (error) {
      if ((error as any).code === 'P2025') {
        throw new ConcurrencyException('Concurrency conflict in batch save');
      }
      throw error;
    }
  }

  async delete(id: SupplierId, version: number): Promise<void> {
    await this.prisma.supplierEntity.update({
      where: {
        id_version: {
          id: id.toString(),
          version: version,
        },
      },
      data: {
        deletedAt: new Date(),
        version: { increment: 1 },
      },
    });
  }

  async exists(id: SupplierId): Promise<boolean> {
    const result = await this.prisma.supplierEntity.findFirst({
      where: { id: id.toString(), ...PrismaUtil.onlyActive() },
      select: { id: true },
    });
    return !!result;
  }

  async findByIds(
    ids: Array<SupplierId>,
    page?: number,
    limit?: number,
  ): Promise<ListResult<Supplier>> {
    const stringIds = ids.map((id) => id.toString());

    const where: Prisma.SupplierEntityWhereInput = {
      ...PrismaUtil.onlyActive(),
      id: { in: stringIds },
    };

    const [raw, total] = await Promise.all([
      this.prisma.supplierEntity.findMany({
        where,
        ...PrismaUtil.paginate(page, limit),
      }),
      this.prisma.supplierEntity.count({ where }),
    ]);

    const items = SupplierPersistenceMapper.toDomainMany(raw);
    items.forEach((i) => this.trackState(i));

    return {
      items,
      total,
    };
  }
}


