import { Catch, HttpException, HttpStatus } from "@nestjs/common";

/**
 * Global exception filter that converts any thrown error into a clean,
 * predictable JSON response for the frontend.
 */
@Catch()
export class HttpExceptionFilter {
  catch(exception, host) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const isHttpException = exception instanceof HttpException;
    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const rawResponse = isHttpException
      ? exception.getResponse()
      : "Internal server error";

    const message =
      typeof rawResponse === "string"
        ? rawResponse
        : rawResponse.message || "Unexpected error";

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
