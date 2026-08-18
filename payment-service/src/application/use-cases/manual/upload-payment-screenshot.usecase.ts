import { Inject, Injectable, Logger } from '@nestjs/common';
import { IStorageService } from '@shared/infra/storage/contracts/storage-service.interface';
import { File } from '@shared/common/utils/file-upload/types/file';
import * as fs from 'fs';
import { randomUUID } from 'crypto';

@Injectable()
export class UploadPaymentScreenshotUseCase {
  private readonly logger = new Logger(UploadPaymentScreenshotUseCase.name);

  constructor(
    @Inject(IStorageService)
    private readonly storageService: IStorageService,
  ) {}

  async execute(file: File): Promise<{ screenshotUrl: string; key: string }> {
    this.logger.log({ originalname: file.originalname }, `Uploading payment screenshot: ${file.originalname}`);

    let buffer: Buffer;
    if (file.buffer) {
      buffer = file.buffer;
    } else if (file.path) {
      buffer = fs.readFileSync(file.path);
    } else {
      throw new Error('File content not found');
    }

    const uuid = randomUUID();
    const filename = `${Date.now()}-${file.originalname}`;
    
    /** 
     * RULE: If it contains user-generated sensitive data → private bucket
     * Payment screenshots are sensitive, so we use uploadPrivate.
     */
    const key = await this.storageService.uploadPrivate(
      buffer,
      filename,
      file.mimetype,
      `payments/pending/${uuid}`,
    );

    // Generate a temporary signed URL for the client to preview the upload
    const signedUrl = await this.storageService.getSignedUrl(key);

    // Clean up temporary file if it was saved to disk
    if (file.path) {
      try {
        fs.unlinkSync(file.path);
      } catch (err) {
        this.logger.warn(
          {
            path: file.path,
            err: err instanceof Error ? err : new Error(String(err)),
          },
          `Failed to delete temporary file: ${file.path}`,
        );
      }
    }

    return { 
      screenshotUrl: signedUrl,
      key: key
    };
  }
}

