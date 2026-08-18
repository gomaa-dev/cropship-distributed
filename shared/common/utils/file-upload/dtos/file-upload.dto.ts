import { ApiProperty } from '@nestjs/swagger';
import * as file from '../types/file';

/** Describes the information needed to upload a file */
export class FileUploadDto {
  /**
   * Product picture
   * @example "picture.png"
   */
  @ApiProperty({ type: 'string', format: 'binary' })
  file: file.File;
}
