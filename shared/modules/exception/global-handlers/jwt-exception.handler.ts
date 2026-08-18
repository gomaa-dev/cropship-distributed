import { HttpStatus, Injectable } from '@nestjs/common';
import {
  BaseExceptionHandler,
  TransformedHttpException,
} from '../types/interfaces';

// /** Catches JsonWebToken Errors and throws the
//  * respective HTTP error
//  */
// @Injectable()
// export class JwtExceptionHandler implements ExceptionHandler {
//   /** Possible Jwt Error names
//    *
//    * Refer to https://www.npmjs.com/package/jsonwebtoken#errors--codes
//    */
//   private jwtErrorNames = [
//     'TokenExpiredError',
//     'JsonWebTokenError',
//     'NotBeforeError',
//   ];

//   /** Catches JsonWebToken Errors and throws the
//    * respective HTTP error
//    */
//   handle(error: Error): void {
//     if (this.isJwtException(error)) {
//       throw new UnauthorizedException('Invalid authorization token');
//     }
//   }

//   /** Returns whether the error is a JwtError or not */
//   private isJwtException(error: Error): boolean {
//     return this.jwtErrorNames.includes(error.name);
//   }
// }

// --- JWT HANDLER ---

@Injectable()
export class JwtExceptionHandler implements BaseExceptionHandler {
  readonly priority = 5;

  private readonly jwtErrorMap: Record<
    string,
    { message: string; code: string }
  > = {
    TokenExpiredError: { message: 'Token has expired', code: 'TOKEN_EXPIRED' },
    JsonWebTokenError: { message: 'Invalid token', code: 'INVALID_TOKEN' },
    NotBeforeError: {
      message: 'Token not yet valid',
      code: 'TOKEN_NOT_YET_VALID',
    },
  };

  canHandle(error: Error): boolean {
    return error.name in this.jwtErrorMap;
  }

  handle(error: Error): TransformedHttpException | null {
    const errorInfo = this.jwtErrorMap[error.name];

    if (errorInfo) {
      return new TransformedHttpException(
        errorInfo.message,
        HttpStatus.UNAUTHORIZED,
        error,
        errorInfo.code,
      );
    }

    return null;
  }
}
