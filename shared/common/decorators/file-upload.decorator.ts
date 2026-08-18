import { UseInterceptors, applyDecorators } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

import { FileUploadDto } from '../utils/file-upload/dtos/file-upload.dto';

/** Add all file upload decorators at once
 *
 * <br>Example: Upload product picture
 */
export function FileUpload(options?: MulterOptions): MethodDecorator {
  return applyDecorators(
    UseInterceptors(FileInterceptor('file', options)),
    ApiConsumes('multipart/form-data'),
    ApiBody({ type: FileUploadDto }),
  );
}
