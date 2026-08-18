export type OrderPriority = 'standard' | 'priority' | 'urgent';

export interface TimeWindow {
  start: Date;
  end: Date;
}

export interface AssignmentContext {
  requiresRefrigeration?: boolean;
  totalWeight?: number;
  totalVolume?: number;
  requestedTimeWindow?: TimeWindow;
  priority?: OrderPriority;
  maxDeliveryTimeMinutes?: number;
  now?: Date;
}

export enum StrategyDecisionType {
  SELECTED = 'SELECTED',
  SKIPPED = 'SKIPPED', // The strategy was not applicable to the context
  NO_DRIVER_FOUND = 'NO_DRIVER_FOUND', // The strategy was applicable, but no driver met the criteria
}

import { Driver } from '../aggregates/driver.aggregate';

export interface StrategyResult {
  decision: StrategyDecisionType;
  driver: Driver | null;
}


