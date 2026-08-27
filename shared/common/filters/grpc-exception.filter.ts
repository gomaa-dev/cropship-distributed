import { status } from "@grpc/grpc-js";
import {
  ArgumentsHost,
  Catch,
  Logger,
  RpcException,
  RpcExceptionFilter,
} from "@nestjs/common";
import { Observable, throwError } from "rxjs";

@Catch()
export class GlobalGrpcExceptionFilter implements RpcExceptionFilter<any> {
  private readonly logger = new Logger(GlobalGrpcExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost): Observable<any> {
    this.logger.error(
      `gRPC Error: ${exception?.message || exception}`,
      exception?.stack,
    );

    let grpcError = {
      code: status.INTERNAL,
      message: "Internal microservice error",
    };

    if (exception instanceof RpcException) {
      const err = exception.getError();
      if (typeof err === "object" && err !== null) {
        grpcError = {
          code: (err as any).code ?? status.INTERNAL,
          message: (err as any).message ?? JSON.stringify(err),
        };
      } else {
        grpcError.message = String(err);
      }
    } else {
      const errName = exception?.name || "";

      if (errName.includes("NotFound")) {
        grpcError.code = status.NOT_FOUND;
      } else if (
        errName.includes("Unauthorized") ||
        errName.includes("Authentication")
      ) {
        grpcError.code = status.UNAUTHENTICATED;
      } else if (
        errName.includes("Forbidden") ||
        errName.includes("Permission")
      ) {
        grpcError.code = status.PERMISSION_DENIED;
      } else if (
        errName.includes("BadRequest") ||
        errName.includes("Validation")
      ) {
        grpcError.code = status.INVALID_ARGUMENT;
      } else if (
        errName.includes("Conflict") ||
        errName.includes("AlreadyExists")
      ) {
        grpcError.code = status.ALREADY_EXISTS;
      }

      // Prevent leaking internal error messages in production if desired,
      // or pass safe messages through.
      if (grpcError.code === status.INTERNAL) {
        grpcError.message = "Internal microservice error";
      } else {
        grpcError.message = exception?.message || grpcError.message;
      }
    }

    return throwError(() => grpcError);
  }
}
