import { Injectable } from "@nestjs/common";
import { map } from "rxjs/operators";

/**
 * Wraps every successful controller response in a consistent JSON envelope:
 * { success: true, data: ..., timestamp: "..." }
 */
@Injectable()
export class ResponseInterceptor {
  intercept(context, next) {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      }))
    );
  }
}
