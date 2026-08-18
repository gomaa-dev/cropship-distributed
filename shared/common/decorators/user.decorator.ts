import { ExecutionContext, createParamDecorator } from '@nestjs/common';

import { AccessTokenContent } from '../../domain/types/access-token-content';

/**
 * Decorator to extract the authenticated user from the request
 * @param property - Optional property key to extract from the user object
 * @returns AccessTokenContent object or specific property value
 */
export const User = createParamDecorator(
  (
    property: keyof AccessTokenContent | undefined,
    ctx: ExecutionContext,
  ): AccessTokenContent | string | string[] | undefined => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as AccessTokenContent;

    if (property && user) {
      return user[property];
    }

    return user;
  },
);
