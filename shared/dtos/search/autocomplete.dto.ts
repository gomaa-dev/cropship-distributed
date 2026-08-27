import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class AutocompleteDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  q: string;
}
