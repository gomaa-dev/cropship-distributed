export abstract class BasePersistenceStrategy<
  TDomain = any,
  TDomainProps = any,
  TPersistenceProps = any,
  TCreateInput = any,
  TUpdateInput = any,
> {
  abstract toPrismaCreate(domain: TDomain): TCreateInput;

  abstract toPrismaUpdateWithDiff(
    domain: TDomain,
    original: TPersistenceProps,
    ...context: any[]
  ): TUpdateInput;

  protected isEqual(a: any, b: any): boolean {
    if (a === b) return true;
    if (a == null && b == null) return true;
    if (a == null || b == null) return false;

    if (typeof a === 'bigint' && typeof b === 'bigint') return a === b;

    // 🎯 Value Object support
    if (typeof a?.equals === 'function') return a.equals(b);
    if (typeof b?.equals === 'function') return b.equals(a);

    if (a instanceof Date && b instanceof Date) {
      return a.getTime() === b.getTime();
    }

    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((item, i) => this.isEqual(item, b[i]));
    }

    if (typeof a === 'object' && typeof b === 'object') {
      const keysA = Object.keys(a);
      const keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;

      return keysA.every(
        (key) => Object.prototype.hasOwnProperty.call(b, key) && this.isEqual(a[key], b[key]),
      );
    }

    return false;
  }

  protected computeDiff<T extends Record<string, any>>(
    original: T,
    current: T,
    options: {
      immutableFields?: string[];
      excludeFields?: string[];
      includeVersion?: boolean;
    } = {},
  ): Partial<T> {
    const {
      immutableFields = ['id', 'createdAt', 'version'],
      excludeFields = [],
      includeVersion = true,
    } = options;

    const skipFields = [...immutableFields, ...excludeFields];
    const diff: any = {};

    for (const [key, currentValue] of Object.entries(current)) {
      if (skipFields.includes(key)) continue;

      if (!this.isEqual(original[key], currentValue)) {
        diff[key] = currentValue;
      }
    }

    // 🎯 Auto-increment version
    if (includeVersion && Object.keys(diff).length > 0) {
      diff.version = { increment: 1 };
    }

    return diff;
  }

  protected computeArrayDelta<T extends { id: string }>(
    existingIds: string[],
    currentItems: T[],
  ): { toDelete: string[]; toCreate: T[]; toUpdate: T[] } {
    const currentIds = currentItems.map((item) => item.id);

    return {
      toDelete: existingIds.filter((id) => !currentIds.includes(id)),
      toCreate: currentItems.filter((item) => !existingIds.includes(item.id)),
      toUpdate: currentItems.filter((item) => existingIds.includes(item.id)),
    };
  }

  protected buildOneToOneUpsert<T extends Record<string, any>>(
    data: T | null,
    exists: boolean,
    immutableFields: string[] = ['id', 'createdAt'],
  ): any {
    if (!data) {
      return exists ? { delete: true } : undefined;
    }

    const updateData = { ...data };
    immutableFields.forEach((field) => delete updateData[field]);

    return {
      upsert: {
        create: data,
        update: updateData,
      },
    };
  }
}
