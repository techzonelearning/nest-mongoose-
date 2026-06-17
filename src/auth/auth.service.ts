import { UserService } from './../user/user.service';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto, RegisterDto, userOtp } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../mail/mail.service';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hash = await bcrypt.hash(registerDto.password, 12);

    let otp = Math.floor(100000 + Math.random() * 999999).toString();
    let otpExpireTime = new Date(Date.now() + 1000 * 60 * 10);
    let newUser = await this.userService.createUser({
      ...registerDto,
      password: hash,
      otp,
      otpExpireTime,
    });

    await this.mailService.sentOtp(registerDto.email, otp);
    return newUser;
  }

  async login(loginDto: LoginDto) {
    let checkUser = await this.userService.findByEmail(loginDto.email);
    if (!checkUser) {
      throw new NotFoundException('user not found');
    }

    let comparePassword = await bcrypt.compare(
      loginDto.password,
      checkUser.password,
    );
    if (!comparePassword) {
      throw new UnauthorizedException('invalid credentials');
    }

    const userObject = checkUser.toObject();
    let token = await this.jwtService.signAsync({ id: userObject._id });
    return {
      message: `${checkUser.name} login successfully!`,
      token,
      user: {
        ...userObject,
        password: '******',
      },
    };
  }

  async otpVerify(userOtp: userOtp) {
    let checkUser = await this.userService.findByEmail(userOtp.email);
    if (!checkUser) {
      throw new NotFoundException('user not found');
    }

    if (checkUser.isVerify) {
      throw new BadRequestException('user already verify');
    }

    if (!userOtp.otp || checkUser.otpExpireTime < new Date()) {
      throw new BadRequestException('your otp expire');
    }

    if (checkUser.otp != userOtp.otp) {
      throw new UnauthorizedException('your otp expire');
    }

    checkUser.isVerify = true;
    await checkUser.save();

    await this.mailService.sentSuccessEmail(checkUser.email, checkUser.name);
    return {
      message: 'user verify successfully!',
    };
  }
}
