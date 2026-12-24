import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { UserRole } from '../../users/schema/users.schema';
import type { JwtPayload } from '../auth.service';

export type AuthenticatedUser = {
  userId: string;
  email: string;
  role: UserRole;
};

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authorization = request.headers.authorization;
    const [scheme, token] = authorization?.split(' ') ?? [];

    if (scheme !== 'Bearer' || !token) {
      throw new UnauthorizedException('Missing or invalid authorization token');
    }

    try {
      const tokenPayload = await this.jwtService.verifyAsync<JwtPayload>(token);
      request.user = {
        userId: tokenPayload.sub,
        email: tokenPayload.email,
        role: tokenPayload.role,
      };
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
