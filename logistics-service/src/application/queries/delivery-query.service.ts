import { Injectable, Inject } from '@nestjs/common';
import { IDeliveryRepository } from '../../domain/contracts/delivery.repository.interface';

@Injectable()
export class DeliveryQueryService {
  constructor(
    @Inject('IDeliveryRepository') private readonly deliveryRepo: IDeliveryRepository
  ) {}

  async getDeliveryStatus(deliveryId: string): Promise<any> {
    const delivery = await this.deliveryRepo.findById(deliveryId);
    return delivery ? delivery.getOriginalState() : null;
  }
}
