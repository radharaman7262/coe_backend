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

@Controller('')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDto) {
    return this.usersService.login(loginDto.email, loginDto.password);
  }
  @UseGuards(JwtAuthGuard)
  @Get('list')
  @HttpCode(200)
  async list(@Req() request: any) {
    return [
      {
        id: 1,
        name: 'Shazman syed g',
      },
    ];
  }
}
