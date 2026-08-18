import { Prisma } from '@prisma/client';

/**
 * Base user without relations
 */
export type UserBase = Prisma.UserEntityGetPayload<object>;

/**
 * User with all possible relations
 */
export type UserWithAllRelations = Prisma.UserEntityGetPayload<{
  include: {
    tokens: true;
    customer: true;
    supplier: true;
    driver: true;
    admin: true;
    Token: true;
  };
}>;

/**
 * User with only authentication-related data
 */
export type UserWithAuth = Prisma.UserEntityGetPayload<{
  include: {
    tokens: true;
    Token: true;
  };
}>;

/**
 * User with role-specific profile
 */
export type UserWithProfile = Prisma.UserEntityGetPayload<{
  include: {
    customer: true;
    supplier: true;
    driver: true;
    admin: true;
  };
}>;

/**
 * Flexible type that accepts any combination of includes
 * This is what your domain entity constructor should accept
 */
export type UserAggregate = UserBase | UserWithAuth | UserWithProfile | UserWithAllRelations;

/**
 * User creation data type
 */
export type UserCreateInput = Prisma.UserEntityCreateInput;

/**
 * User update data type
 */
export type UserUpdateInput = Prisma.UserEntityUpdateInput;

/**
 * User where unique input for queries
 */
export type UserWhereUniqueInput = Prisma.UserEntityWhereUniqueInput;

