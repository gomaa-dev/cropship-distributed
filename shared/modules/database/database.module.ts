import { Global, Module } from '@nestjs/common';

import { CacheModule } from '../cache/cache.module';
import { CacheExtensionService } from '../cache/services/cache-extension.service';
import { PrismaService } from './prisma.service';
import { UnitOfWork } from './unit-of-work';

@Global()
@Module({
  imports: [CacheModule],
  providers: [PrismaService, CacheExtensionService, UnitOfWork],
  exports: [PrismaService, UnitOfWork],
})
export class DatabaseModule {}
