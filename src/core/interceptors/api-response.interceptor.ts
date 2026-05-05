import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  ApiSuccessResponse,
  ResponseBodyWithMeta,
} from '@/shared/dto/api-response.dto';
import { RESPONSE_MESSAGE_KEY } from './response-message.decorator';

@Injectable()
export class ApiResponseInterceptor<T> implements NestInterceptor<
  T | ResponseBodyWithMeta<T>,
  ApiSuccessResponse<T>
> {
  constructor(private readonly reflector: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler<T | ResponseBodyWithMeta<T>>,
  ): Observable<ApiSuccessResponse<T>> {
    const message =
      this.reflector.getAllAndOverride<string>(RESPONSE_MESSAGE_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) ?? this.getDefaultMessage(context);

    return next.handle().pipe(
      map((body) => {
        const normalized = this.normalizeBody(body);

        return {
          success: true,
          message,
          data: normalized.data,
          ...(normalized.meta ? { meta: normalized.meta } : {}),
        };
      }),
    );
  }

  private normalizeBody(body: T | ResponseBodyWithMeta<T>) {
    if (this.hasDataProperty(body)) {
      return {
        data: body.data,
        meta: body.meta,
      };
    }

    return {
      data: (body ?? null) as T,
      meta: undefined,
    };
  }

  private hasDataProperty(
    body: T | ResponseBodyWithMeta<T>,
  ): body is ResponseBodyWithMeta<T> {
    return typeof body === 'object' && body !== null && 'data' in body;
  }

  private getDefaultMessage(context: ExecutionContext): string {
    const method = context.switchToHttp().getRequest<Request>().method;

    switch (method) {
      case 'GET':
        return 'Data berhasil diambil.';
      case 'POST':
        return 'Data berhasil disimpan.';
      case 'PATCH':
      case 'PUT':
        return 'Data berhasil diperbarui.';
      case 'DELETE':
        return 'Data berhasil dihapus.';
      default:
        return 'Permintaan berhasil diproses.';
    }
  }
}
