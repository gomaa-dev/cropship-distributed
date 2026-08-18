import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class BigIntSerializationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(map((data) => this.serialize(data)));
  }

  private serialize(obj: any, depth = 0, seen = new WeakSet()): any {
    if (obj === null || obj === undefined || depth > 10) {
      return obj;
    }

    if (typeof obj === 'bigint') {
      return obj.toString();
    }

    if (obj instanceof Date) {
      return obj;
    }

    // Guard against circular references
    if (typeof obj === 'object' && obj !== null) {
      if (seen.has(obj)) {
        return '[Circular]';
      }
      seen.add(obj);
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.serialize(item, depth + 1, seen));
    }

    if (typeof obj === 'object' && obj !== null) {
      const newObj: any = {};
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          newObj[key] = this.serialize(obj[key], depth + 1, seen);
        }
      }
      return newObj;
    }

    return obj;
  }
}
