export const CustomerSortFields = {
  CREATED_AT: 'createdAt',
  LOYALTY_POINTS: 'loyaltyPoints',
  TOTAL_SPENT: 'totalSpent',
  LAST_ORDER_DATE: 'lastOrderDate',
  NAME: 'name',
} as const;

export type CustomerSortField = (typeof CustomerSortFields)[keyof typeof CustomerSortFields];

