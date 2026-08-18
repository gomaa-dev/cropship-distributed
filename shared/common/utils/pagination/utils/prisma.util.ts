import { Prisma } from '@prisma/client';

export class PrismaUtil {
  /**
   * Translates page/limit to skip/take.
   * Ensures numbers are non-negative and within safe bounds.
   */
  static paginate(page: number = 1, limit: number = 10) {
    const take = Math.max(1, Math.min(limit, 100)); // Guard against huge limits
    const skip = (Math.max(1, page) - 1) * take;
    return { skip, take };
  }

  /**
   * Standardizes sorting logic.
   * Handles the 'field' or '-field' (desc) convention often used in APIs.
   */
  static toOrderBy(
    sortBy?: string,
    sortOrder: 'asc' | 'desc' = 'asc',
  ): Record<string, 'asc' | 'desc'> {
    if (!sortBy) return { createdAt: 'desc' };

    // Support '-column' notation for descending
    const field = sortBy.startsWith('-') ? sortBy.substring(1) : sortBy;
    const direction = sortBy.startsWith('-') ? 'desc' : sortOrder;

    return { [field]: direction };
  }

  /**
   * Safely builds a date range object.
   * Only includes gte/lte if the values are provided.
   */
  static toDateRange(start?: Date, end?: Date) {
    if (!start && !end) return undefined;
    return {
      ...(start && { gte: start }),
      ...(end && { lte: end }),
    };
  }

  /**
   * Standardizes case-insensitive search.
   */
  static toSearch(term?: string, mode: Prisma.QueryMode = 'insensitive') {
    if (!term || term.trim() === '') return undefined;
    return {
      contains: term.trim(),
      mode,
    };
  }

  /**
   * Global filter to exclude soft-deleted records.
   */
  static onlyActive(): { deletedAt: null } {
    return { deletedAt: null };
  }

  // InputJsonValue
  // ├── InputJsonObject
  // ├── InputJsonArray
  // ├── string
  // ├── number
  // ├── boolean
  // └── null
  static jsonField(value: unknown): Prisma.InputJsonValue {
    return value ?? Prisma.JsonNull;
  }

  static jsonArray(value: unknown[] | null | undefined): Prisma.InputJsonArray {
    return (value ?? []) as Prisma.InputJsonArray;
  }

  static jsonObject(value: Record<string, unknown> | null | undefined): Prisma.InputJsonObject {
    return (value ?? {}) as Prisma.InputJsonObject;
  }
}
