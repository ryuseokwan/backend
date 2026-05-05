import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = unknown>(
    err: unknown,
    user: TUser,
    info: unknown,
    context: ExecutionContext,
  ): TUser | null {
    void info;
    void context;

    if (err) {
      throw err instanceof Error ? err : new Error('Authentication failed');
    }

    return user ?? null;
  }
}
