import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const isHttp = exception instanceof HttpException;
    const name = exception instanceof Error ? exception.name : "";
    const isDatabaseError = /mongo|mongoose/i.test(name);
    const status = isHttp ? exception.getStatus() : isDatabaseError ? HttpStatus.SERVICE_UNAVAILABLE : HttpStatus.INTERNAL_SERVER_ERROR;
    const body = isHttp ? exception.getResponse() : null;
    const message = typeof body === "string" ? body : body && typeof body === "object" && "message" in body ? (body as { message: unknown }).message : status === HttpStatus.SERVICE_UNAVAILABLE ? "Database is temporarily unavailable. Please retry." : "Internal server error";
    const error = body && typeof body === "object" && "error" in body ? String((body as { error: unknown }).error) : status === 404 ? "Not Found" : status === 503 ? "Service Unavailable" : status >= 500 ? "Internal Server Error" : "Bad Request";
    if (!isHttp) console.error(exception);
    response.status(status).json({ statusCode: status, error, message, path: request.url, timestamp: new Date().toISOString() });
  }
}
