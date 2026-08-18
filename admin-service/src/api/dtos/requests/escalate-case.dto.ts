import { IsString, IsUUID } from 'class-validator';

export class EscalateCaseDto {
  @IsUUID()
  escalateToId: string;

  @IsString()
  reason: string;
}
