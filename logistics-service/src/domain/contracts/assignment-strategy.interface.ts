import { GeoCoordinate } from '@logistics/domain/value-objects/geo-coordinate.vo';

import { Driver } from '../aggregates/driver.aggregate';
import { AssignmentContext, StrategyResult } from '../types/assignment.types';

export interface IAssignmentStrategy {
  selectDriver(
    availableDrivers: Driver[],
    destination: GeoCoordinate,
    context?: AssignmentContext,
  ): StrategyResult;
}


