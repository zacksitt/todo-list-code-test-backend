import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from '../user/dto/login-user.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    try {
      const user = await this.userService.create(createUserDto);
      const token = this.generateToken(user._id);
      return {
        user,
        token,
      };
    } catch {
      throw new InternalServerErrorException('Failed to register user');
    }
  }

  async login(loginUserDto: LoginUserDto) {
    try {
      const user = await this.userService.validateUser(loginUserDto);
      const token = this.generateToken(user._id);
      return {
        user,
        token,
      };
    } catch {
      throw new InternalServerErrorException('Failed to login user');
    }
  }

  private generateToken(userId: string) {
    const payload = { sub: userId };
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_SECRET') || 'your-secret-key',
      expiresIn: '24h',
    });
  }
}
