import { SetMetadata } from '@nestjs/common';

export const EXCEPTION_HANDLER_METADATA = 'EXCEPTION_HANDLER';

export const IsExceptionHandler = () => SetMetadata(EXCEPTION_HANDLER_METADATA, true);
