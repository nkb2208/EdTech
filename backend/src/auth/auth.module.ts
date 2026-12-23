import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { JWT_SECRET } from '../config/jwt-secret';
import { LocalStrategy } from './strategies/local.strategies';
import { PassportAuthController } from './passport-auth.controller';

@Module({
  providers: [AuthService, LocalStrategy],
  controllers: [AuthController, PassportAuthController],
  imports: [UsersModule,
    JwtModule.register({
      global:true,
      secret: JWT_SECRET,
      signOptions:{expiresIn: "1d"},
    }),
    PassportModule,
  ],
})
export class AuthModule {}
