import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@shared/domain/enums';

import { IS_ADMIN_KEY } from '../decorators/is-admin.decorator';
import { ROLES_KEY } from '../decorators/roles.decorator';

/** Checks if the user accessing the route has the required roles
 *
 * For more on NestJs Guards: https://docs.nestjs.com/guards
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const isAdminOnly = this.reflector.getAllAndOverride<boolean>(IS_ADMIN_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    // 🏛️ Symphony Rule: Standardize the user object path
    const userRole = user?.userRole;

    if (!userRole) return false;

    // 1. Explicit Admin Override
    if (userRole === UserRole.ADMIN) return true;

    // 2. Strict Admin-Only Check
    if (isAdminOnly) return false;

    // 3. Fallback: If Guard is applied but no @Roles() exists, DENY
    // This forces developers to be explicit about permissions.
    if (!requiredRoles) return false;

    // 4. Role Membership
    return requiredRoles.includes(userRole);
  }
}

