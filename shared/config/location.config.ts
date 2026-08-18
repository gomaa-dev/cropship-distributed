import { registerAs } from '@nestjs/config';

export const locationConfig = registerAs('location', () => ({
  geocodingApiKey: process.env.GEOCODING_API_KEY,
}));
