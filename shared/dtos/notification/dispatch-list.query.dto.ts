import { IsNotEmpty, IsString } from 'class-validator';

export class NotificationDispatchQueryDto {
  @IsNotEmpty()
  @IsString()
  correlationId: string;
}
