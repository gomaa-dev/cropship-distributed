import { Module } from '@nestjs/common';
import { IStorageService } from './contracts/storage-service.interface';
import { S3StorageService } from './s3-storage.service';

@Module({
  providers: [
    {
      provide: IStorageService,
      useClass: S3StorageService,
    },
  ],
  exports: [IStorageService],
})
export class StorageModule {}
