import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  status: number;
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const status = response.statusCode;

    return next.handle().pipe(
      map((data) => ({
        status,
        message: this.getMessage(status),
        data,
      })),
    );
  }

  private getMessage(status: number): string {
    switch (status) {
      case HttpStatus.CREATED:
        return 'Created successfully';
      case HttpStatus.OK:
        return 'Success';
      case HttpStatus.NO_CONTENT:
        return 'Deleted successfully';
      default:
        return 'Success';
    }
  }
}
