import { IsNotEmpty, IsString } from 'class-validator';

export class AddOrderNoteRequestDto {
  @IsNotEmpty()
  @IsString()
  note: string;
}
