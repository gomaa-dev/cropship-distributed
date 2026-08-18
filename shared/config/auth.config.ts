import { registerAs } from '@nestjs/config';

export const authConfig = registerAs('auth', () => ({
  access: {
    secret: process.env.ACCESS_JWT_SECRET,
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  },
  refresh: {
    secret: process.env.REFRESH_JWT_SECRET,
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  },
  hashing: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10),
  },
}));
