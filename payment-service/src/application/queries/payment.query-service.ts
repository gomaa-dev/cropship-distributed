import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/modules/database/prisma.service';
import { IStorageService } from '@shared/infra/storage/contracts/storage-service.interface';
import { PaymentResponseDto } from '../../application/dtos/responses/payment.response.dto';
import { ManualPaymentMethodConfigResponseDto } from '../../application/dtos/responses/manual-payment-method-config.response.dto';
import { PaymentDtoMapper } from '../mappers/payment-dto.mapper';
import { PaymentReadStrategy } from '../../infrastructure/persistence/payment.read-strategy';

@Injectable()
export class PaymentQueryService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(IStorageService)
    private readonly storageService: IStorageService,
  ) {}

  async findById(id: string): Promise<PaymentResponseDto | null> {
    const raw = await this.prisma.paymentEntity.findUnique({
      where: { id },
      select: PaymentReadStrategy.detailSelect,
    });
    
    if (!raw) return null;

    const dto = PaymentDtoMapper.toDtoFromRaw(raw);
    await this.signScreenshotUrl(dto);
    return dto;
  }

  async findByOrderId(orderId: string): Promise<PaymentResponseDto | null> {
    const raw = await this.prisma.paymentEntity.findUnique({
      where: { orderId },
      select: PaymentReadStrategy.detailSelect,
    });

    if (!raw) return null;

    const dto = PaymentDtoMapper.toDtoFromRaw(raw);
    await this.signScreenshotUrl(dto);
    return dto;
  }

  private async signScreenshotUrl(dto: PaymentResponseDto): Promise<void> {
    if (dto.manualPaymentTransactions?.screenshotUrls) {
      const signedUrls = await Promise.all(
        dto.manualPaymentTransactions.screenshotUrls.map(async (url) => {
          if (!url.startsWith('http')) {
            return this.storageService.getSignedUrl(url);
          }
          return url;
        }),
      );
      dto.manualPaymentTransactions.screenshotUrls = signedUrls;
      dto.manualPaymentTransactions.screenshotUrl = signedUrls.join(',');
    } else if (dto.manualPaymentTransactions?.screenshotUrl) {
      const urls = dto.manualPaymentTransactions.screenshotUrl.split(',').map((s) => s.trim()).filter(Boolean);
      const signedUrls = await Promise.all(
        urls.map(async (url) => {
          if (!url.startsWith('http')) {
            return this.storageService.getSignedUrl(url);
          }
          return url;
        }),
      );
      dto.manualPaymentTransactions.screenshotUrl = signedUrls.join(',');
      dto.manualPaymentTransactions.screenshotUrls = signedUrls;
    }
  }

  async getManualPaymentMethods(): Promise<ManualPaymentMethodConfigResponseDto[]> {
    const raws = await this.prisma.paymentMethodConfigEntity.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    return PaymentDtoMapper.toManualConfigDtoMany(raws);
  }
}

