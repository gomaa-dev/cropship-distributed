import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { DriverDto } from '@shared/contracts/api/dtos/driver.dto';
import { DeliveryDto } from '@shared/contracts/api/dtos/delivery.dto';
import { DriverPersistenceMapper } from 'src/modules/logistics/internal/infra/mappers/driver-persistence.mapper';
import { DeliveryPersistenceMapper } from 'src/modules/logistics/internal/infra/mappers/delivery-persistence.mapper';
import { DriverDtoMapper } from 'src/modules/logistics/internal/application/mappers/driver-dto.mapper';
import { DeliveryDtoMapper } from 'src/modules/logistics/internal/application/mappers/delivery-dto.mapper';
import { DriverNotFoundException, DeliveryNotFoundException } from '../../domain/exceptions/logistics.exceptions';

@Injectable()
export class LogisticsQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async findDriverById(id: string): Promise<DriverDto> {
    const raw = await this.prisma.driverEntity.findUnique({ where: { id } });
    if (!raw) throw new DriverNotFoundException({ driverId: id });
    
    const driver = DriverPersistenceMapper.toDomain(raw);
    return DriverDtoMapper.toDto(driver);
  }

  async findDeliveryById(id: string): Promise<DeliveryDto> {
    const raw = await this.prisma.deliveryEntity.findUnique({ 
      where: { id },
      include: { attempts: true } as any
    });
    if (!raw) throw new DeliveryNotFoundException({ deliveryId: id });

    const delivery = DeliveryPersistenceMapper.toDomain(raw);
    return DeliveryDtoMapper.toDto(delivery);
  }

  async findDeliveryByOrderId(orderId: string): Promise<DeliveryDto> {
    const raw = await this.prisma.deliveryEntity.findUnique({ 
      where: { orderId },
      include: { attempts: true } as any
    });
    if (!raw) throw new DeliveryNotFoundException({ orderId });

    const delivery = DeliveryPersistenceMapper.toDomain(raw);
    return DeliveryDtoMapper.toDto(delivery);
  }

  async listAvailableDrivers(): Promise<DriverDto[]> {
    const rawDrivers = await this.prisma.driverEntity.findMany({
      where: { status: 'AVAILABLE' }
    });

    return rawDrivers.map(raw => {
      const driver = DriverPersistenceMapper.toDomain(raw);
      return DriverDtoMapper.toDto(driver);
    });
  }

  async listAllDrivers(): Promise<DriverDto[]> {
    const rawDrivers = await this.prisma.driverEntity.findMany({
      include: { user: true } as any
    });

    return rawDrivers.map((raw: any) => {
      const driver = DriverPersistenceMapper.toDomain(raw);
      const dto = DriverDtoMapper.toDto(driver);
      return {
        ...dto,
        name: raw.user?.name,
        email: raw.user?.email,
        phoneNumber: raw.user?.phoneNumber ?? null,
        isActive: raw.user?.isActive ?? false,
      };
    });
  }
}

