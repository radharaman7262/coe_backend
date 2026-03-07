import {
  Controller,
  Post,
  Body,
  HttpCode,
  Get,
  UseGuards,
  Req,
  Query,
  Put,
  HttpStatus,
  Param,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { ForgotPasswordDto } from './dto/create-user.dto';
import { ValidateEmailDto } from './dto/validate.dto';

@Controller('')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDto) {
    return this.usersService.login(
      loginDto.email,
      loginDto.password,
      loginDto.specializationId,
    );
  }

  @Post('forgot')
  @HttpCode(200)
  async sendResetLink(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.usersService.sendResetLink(forgotPasswordDto.email);
  }

  @UseGuards(JwtAuthGuard)
  @Put('update-password')
  @HttpCode(HttpStatus.OK)
  async updatePassword(@Body() dto: UpdatePasswordDto, @Req() req: any) {
    const uid = (req as any).user?.userId;
    return this.usersService.updatePassword(uid, dto.password, dto.oldPassword);
  }

  @Post('validate')
  @HttpCode(200)
  async validate(@Body() body: ValidateEmailDto) {
    return this.usersService.validate(body.email);
  }
}
