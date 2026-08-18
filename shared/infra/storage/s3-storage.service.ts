import { DeleteObjectCommand, PutObjectCommand, S3Client, GetObjectCommand, CopyObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IStorageService } from './contracts/storage-service.interface';

@Injectable()
export class S3StorageService implements IStorageService {
  private readonly logger = new Logger(S3StorageService.name);
  private readonly s3: S3Client;
  private readonly publicBucket: string;
  private readonly privateBucket: string;
  private readonly publicUrl: string;

  constructor(private readonly configService: ConfigService) {
    const accountId = this.configService.get<string>('storage.r2.accountId');
    const accessKeyId = this.configService.get<string>('storage.r2.accessKeyId');
    const secretAccessKey = this.configService.get<string>('storage.r2.secretAccessKey');
    
    this.publicBucket = this.configService.get<string>('storage.r2.public.bucket')!;
    this.publicUrl = this.configService.get<string>('storage.r2.public.url')!;
    this.privateBucket = this.configService.get<string>('storage.r2.private.bucket')!;

    this.s3 = new S3Client({
      region: 'auto',
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
      },
    });
  }

  async uploadPublic(fileBuffer: Buffer, filename: string, mimetype: string, folder?: string): Promise<string> {
    const key = folder ? `${folder}/${filename}` : filename;
    await this.putObject(this.publicBucket, key, fileBuffer, mimetype);
    return `${this.publicUrl}/${key}`;
  }

  async uploadPrivate(fileBuffer: Buffer, filename: string, mimetype: string, folder?: string): Promise<string> {
    const key = folder ? `${folder}/${filename}` : filename;
    await this.putObject(this.privateBucket, key, fileBuffer, mimetype);
    return key;
  }

  async deletePublic(url: string): Promise<void> {
    const key = url.replace(`${this.publicUrl}/`, '');
    await this.deleteObject(this.publicBucket, key);
  }

  async deletePrivate(key: string): Promise<void> {
    await this.deleteObject(this.privateBucket, key);
  }

  async copyPrivate(sourceKey: string, destinationKey: string): Promise<void> {
    try {
      await this.s3.send(
        new CopyObjectCommand({
          Bucket: this.privateBucket,
          CopySource: `${this.privateBucket}/${sourceKey}`,
          Key: destinationKey,
        }),
      );
    } catch (error) {
      this.logger.error(
        {
          sourceKey,
          destinationKey,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        'Failed to copy file in private bucket',
      );
      throw error;
    }
  }

  async getSignedUrl(key: string, expiresIn = 3600): Promise<string> {
    try {
      const command = new GetObjectCommand({
        Bucket: this.privateBucket,
        Key: key,
      });
      return await getSignedUrl(this.s3, command, { expiresIn });
    } catch (error) {
      this.logger.error(
        {
          key,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Failed to generate signed URL for key ${key}`,
      );
      throw error;
    }
  }

  private async putObject(bucket: string, key: string, body: Buffer, contentType: string): Promise<void> {
    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: body,
          ContentType: contentType,
        }),
      );
    } catch (error) {
      this.logger.error(
        {
          key,
          bucket,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Failed to upload ${key} to bucket ${bucket}`,
      );
      throw error;
    }
  }

  private async deleteObject(bucket: string, key: string): Promise<void> {
    try {
      await this.s3.send(
        new DeleteObjectCommand({
          Bucket: bucket,
          Key: key,
        }),
      );
    } catch (error) {
      this.logger.error(
        {
          key,
          bucket,
          err: error instanceof Error ? error : new Error(String(error)),
        },
        `Failed to delete ${key} from bucket ${bucket}`,
      );
      throw error;
    }
  }
}
