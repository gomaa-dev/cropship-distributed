import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { BasePersistenceStrategy } from '@shared/infra/persistence/base-persistence.strategy';

import { User, UserProps } from '../../../domain/aggregates/user.aggregate'; 
import { UserPersistenceMapper, UserPersistenceProps } from '../mappers/user-persistence.mapper';

@Injectable()
export class UserPersistenceStrategy extends BasePersistenceStrategy<
  User,
  UserProps,
  UserPersistenceProps,
  Prisma.UserEntityCreateInput,
  Prisma.UserEntityUpdateInput
> {  /**
   * ATOMIC CREATE
   */
  toPrismaCreate(user: User): Prisma.UserEntityCreateInput {
    // get the standardized props
    const props = UserPersistenceMapper.toPersistence(user);

    // Return exact Prisma Create Input
    return {
      id: props.id,
      email: props.email,
      password: props.password,
      name: props.name,
      phoneNumber: props.phoneNumber,
      country: props.country,
      role: props.role,
      isActive: props.isActive,

      // Localization
      preferredLanguage: props.preferredLanguage,
      timezone: props.timezone,

      // Value Objects (Flattened)
      emailVerified: props.emailVerified,
      phoneVerified: props.phoneVerified,

      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
      version: props.version,
    };
  }

  /**
   * UPDATE STRATEGY WITH SURGICAL DIFF
   */
  toPrismaUpdateWithDiff(user: User, original: UserPersistenceProps): Prisma.UserEntityUpdateInput {
    const current = UserPersistenceMapper.toPersistence(user);

    return this.computeDiff(original, current, {
      immutableFields: ['id', 'email', 'createdAt'],
    });
  }
}



