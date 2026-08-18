import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import type { ZodSchema } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  transform(value: any, metadata: ArgumentMetadata) {
    if (metadata.type !== 'query' && metadata.type !== 'body') {
      return value;
    }
    
    const result = this.schema.safeParse(value);
    if (result.success) {
      return result.data;
    }
    
    throw new BadRequestException({
      message: 'Validation failed',
      errors: result.error.issues,
    });
  }
}
