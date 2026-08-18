import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { DeliveryOptionResponseDto } from '../../application/dtos/responses/delivery-option.response.dto';
import { UpdateDeliveryOptionRequestDto } from '../../application/dtos/requests/update-delivery-option.request.dto';

@Injectable()
export class DeliveryOptionQueryService {
  constructor(private readonly prisma: PrismaService) {}

  async getActiveDeliveryOptions(): Promise<DeliveryOptionResponseDto[]> {
    const raws = await this.prisma.deliveryOptionEntity.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    return raws.map(DeliveryOptionResponseDto.fromEntity);
  }

  async getAllDeliveryOptions(): Promise<DeliveryOptionResponseDto[]> {
    const raws = await this.prisma.deliveryOptionEntity.findMany({
      orderBy: { displayOrder: 'asc' },
    });
    return raws.map(DeliveryOptionResponseDto.fromEntity);
  }

  async updateDeliveryOption(
    id: string,
    dto: UpdateDeliveryOptionRequestDto,
  ): Promise<DeliveryOptionResponseDto> {
    const exists = await this.prisma.deliveryOptionEntity.findUnique({
      where: { id },
    });
    if (!exists) {
      throw new NotFoundException(`Delivery option with ID ${id} not found`);
    }

    const updateData: any = {};
    if (dto.displayNameEn !== undefined) updateData.displayNameEn = dto.displayNameEn;
    if (dto.displayNameAr !== undefined) updateData.displayNameAr = dto.displayNameAr;
    if (dto.feeCents !== undefined) updateData.feeCents = BigInt(dto.feeCents);
    if (dto.minimumOrderCents !== undefined) {
      updateData.minimumOrderCents = dto.minimumOrderCents !== null ? BigInt(dto.minimumOrderCents) : null;
    }
    if (dto.etaHours !== undefined) updateData.etaHours = dto.etaHours;
    if (dto.isActive !== undefined) updateData.isActive = dto.isActive;
    if (dto.displayOrder !== undefined) updateData.displayOrder = dto.displayOrder;

    const updated = await this.prisma.deliveryOptionEntity.update({
      where: { id },
      data: updateData,
    });

    return DeliveryOptionResponseDto.fromEntity(updated);
  }
}


