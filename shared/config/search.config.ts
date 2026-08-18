import { registerAs } from '@nestjs/config';

export const searchConfig = registerAs('search', () => ({
  maxAlertsPerCustomer: parseInt(process.env.SEARCH_MAX_ALERTS_PER_CUSTOMER || '20', 10),
  autocompleteCacheTtl: parseInt(process.env.SEARCH_AUTOCOMPLETE_CACHE_TTL_S || '3600', 10),
}));
