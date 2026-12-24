import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../users/schema/users.schema';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};

export type AuthUserProfile = {
  userId: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
};

export type AuthResult = {
  accessToken: string;
  user: AuthUserProfile;
};

const BCRYPT_SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(input: RegisterDto): Promise<AuthResult> {
    const existingUser = await this.usersService.findByEmail(input.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(
      input.password,
      BCRYPT_SALT_ROUNDS,
    );

    const createdUser = await this.usersService.create({
      fullName: input.fullName,
      email: input.email,
      password: hashedPassword,
      role: input.role,
      avatarUrl: input.avatarUrl,
    });

    return this.signIn({
      userId: createdUser._id.toString(),
      fullName: createdUser.fullName,
      email: createdUser.email,
      role: createdUser.role,
      avatarUrl: createdUser.avatarUrl,
    });
  }

  async authenticate(input: LoginDto): Promise<AuthResult> {
    const user = await this.validateUser(input);
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.signIn(user);
  }

  async validateUser(input: LoginDto): Promise<AuthUserProfile | null> {
    const user = await this.usersService.findByEmail(input.email);
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return {
      userId: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    };
  }

  async getProfile(userId: string): Promise<AuthUserProfile> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      userId: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    };
  }

  async signIn(user: AuthUserProfile): Promise<AuthResult> {
    const tokenPayload: JwtPayload = {
      sub: user.userId,
      email: user.email,
      role: user.role,
    };

    const accessToken = await this.jwtService.signAsync(tokenPayload);

    return {
      accessToken,
      user,
    };
  }
}
