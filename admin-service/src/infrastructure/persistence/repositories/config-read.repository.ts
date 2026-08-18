import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { ISystemConfigReadRepository } from '../../../domain/contracts/config-read.repository.interface';

@Injectable()
export class SystemConfigReadRepository implements ISystemConfigReadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByKey(key: string): Promise<any | null> {
    return this.prisma.systemConfigEntity.findFirst({
      where: { key },
    });
  }

  async findAll(): Promise<any[]> {
    return this.prisma.systemConfigEntity.findMany();
  }
}
