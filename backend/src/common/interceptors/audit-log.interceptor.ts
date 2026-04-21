import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, user, body, ip } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap((response) => {
        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
          console.log(
            JSON.stringify({
              type: 'AUDIT',
              userId: user?.id,
              userEmail: user?.email,
              method,
              url,
              ip,
              duration: Date.now() - now,
              timestamp: new Date().toISOString(),
            }),
          );
        }
      }),
    );
  }
}
