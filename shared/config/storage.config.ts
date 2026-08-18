import { registerAs } from '@nestjs/config';

export const storageConfig = registerAs('storage', () => ({
  r2: {
    accountId: process.env.R2_ACCOUNT_ID,
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    public: {
      bucket: process.env.R2_PUBLIC_BUCKET,
      url: process.env.R2_PUBLIC_URL,
    },
    private: {
      bucket: process.env.R2_PRIVATE_BUCKET,
    },
  },
}));
