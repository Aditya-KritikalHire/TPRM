import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

type Role = 'ADMIN' | 'RISK_OWNER' | 'VENDOR' | 'VIEWER';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(payload: {
    email: string;
    password: string;
    name: string;
    role: string;
  }) {
    if (!payload.email || !payload.password || !payload.name || !payload.role) {
      throw new BadRequestException('email, password, name, and role are required');
    }

    const role = this.normalizeRole(payload.role);
    if (!role) {
      throw new BadRequestException(
        'role must be ADMIN, RISK_OWNER, VENDOR, or VIEWER',
      );
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await this.usersService.create({
      email: payload.email.toLowerCase(),
      name: payload.name,
      passwordHash,
      role,
    });

    return this.buildAuthResponse(user);
  }

  async login(payload: { email: string; password: string }) {
    if (!payload.email || !payload.password) {
      throw new BadRequestException('email and password are required');
    }
    const user = await this.usersService.findByEmail(payload.email.toLowerCase());
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const matches = await bcrypt.compare(payload.password, user.passwordHash);
    if (!matches) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.buildAuthResponse(user);
  }

  async me(headers: Record<string, any>) {
    const token = this.extractToken(headers);
    if (!token) {
      throw new UnauthorizedException('Not authenticated');
    }
    const payload = await this.jwtService.verifyAsync(token, {
      secret: process.env.JWT_SECRET || 'dev-secret',
    });
    return {
      id: payload.sub,
      name: payload.name,
      role: payload.role,
      email: payload.email,
    };
  }

  private normalizeRole(role: string): Role | undefined {
    const upper = role?.toUpperCase();
    if (upper === 'ADMIN') return 'ADMIN';
    if (upper === 'RISK_OWNER' || upper === 'RISK-OWNER') return 'RISK_OWNER';
    if (upper === 'VENDOR') return 'VENDOR';
    if (upper === 'VIEWER') return 'VIEWER';
    if (!role) return undefined;
    throw new BadRequestException(
      'Invalid role. Expected ADMIN, RISK_OWNER, VENDOR, or VIEWER.',
    );
  }

  private buildAuthResponse(user: any) {
    const token = this.jwtService.sign({
      sub: user._id?.toString() || user.id,
      name: user.name,
      role: user.role,
      email: user.email,
    });
    return {
      token,
      user: {
        id: user._id?.toString() || user.id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
    };
  }

  private extractToken(headers: Record<string, any>): string | undefined {
    const authHeader =
      headers['authorization'] ||
      headers['Authorization'] ||
      headers['AUTHORIZATION'];
    if (!authHeader || typeof authHeader !== 'string') return undefined;
    const [scheme, value] = authHeader.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !value) return undefined;
    return value;
  }
}
