import { Injectable } from '@nestjs/common';

import { OrderNotFoundException } from '../../domain/exceptions/order.exceptions';

import { OrderListResponseDto } from '../../application/dtos/responses/order-list.response.dto';
import { OrderResponseDto } from '../../application/dtos/responses/order.response.dto';
import { OrderQueryRepository } from '../../infrastructure/persistence/order-query.repository';
import { OrderDtoMapper } from '../mappers/order-dto.mapper';
import { ListOrdersQuery } from './list-orders.query';

@Injectable()
export class OrderQueryService {
  constructor(private readonly queryRepository: OrderQueryRepository) {}

  async findById(id: string): Promise<OrderResponseDto> {
    const raw = await this.queryRepository.findById(id);
    if (!raw) throw new OrderNotFoundException({ id });

    return OrderDtoMapper.toResponseDto(raw);
  }

  async findByIdempotencyKey(key: string): Promise<OrderResponseDto | null> {
    const raw = await this.queryRepository.findByIdempotencyKey(key);
    if (!raw) return null;

    return OrderDtoMapper.toResponseDto(raw);
  }

  async findByCustomer(query: ListOrdersQuery): Promise<OrderListResponseDto> {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const [items, total] = await this.queryRepository.findByCustomerId(
      query.customerId,
      skip,
      limit,
      query.status,
    );

    return OrderDtoMapper.toListResponseDto(items, total, page, limit);
  }

  async findAll(filters: any, page: number = 1, limit: number = 10): Promise<OrderListResponseDto> {
    const skip = (page - 1) * limit;
    const [items, total] = await this.queryRepository.findAll(filters, skip, limit);

    return OrderDtoMapper.toListResponseDto(items, total, page, limit);
  }
}

