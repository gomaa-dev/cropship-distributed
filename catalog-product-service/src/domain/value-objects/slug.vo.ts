export class Slug {
  private constructor(private readonly _value: string) {
    if (!Slug.isValid(_value)) {
      throw new Error(`Invalid slug format: ${_value}`);
    }
  }

  public static create(value: string): Slug {
    return new Slug(value);
  }

  public static fromName(name: string): Slug {
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return new Slug(slug);
  }

  public get value(): string {
    return this._value;
  }

  public static isValid(slug: string): boolean {
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return slugRegex.test(slug);
  }

  public equals(other: Slug): boolean {
    return this._value === other.value;
  }

  public toString(): string {
    return this._value;
  }
}
