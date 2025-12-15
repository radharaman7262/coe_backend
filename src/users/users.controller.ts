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
import { CreateUserDto, ForgotPasswordDto } from './dto/create-user.dto';
import { JwtDatabaseAuthGuard } from '../auth/access-control/JwtDatabaseAuthGuard';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { StatusDto } from '../roles/dto/status-update-role.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/access-control/jwt-auth.guard';

@Controller('')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDto) {
    return this.usersService.login(loginDto.email, loginDto.password);
  }

  @UseGuards(JwtAuthGuard)
  @Get('refresh-token')
  @HttpCode(200)
  async refreshToken(@Req() request: any) {
    return this.usersService.refreshToken(request.user);
  }
  @UseGuards(JwtDatabaseAuthGuard)
  @Post('user')
  async createUser(@Req() request: any, @Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto, request.user);
  }

  //@UseGuards(JwtDatabaseAuthGuard)
  @Get('grades')
  @HttpCode(200)
  async gradeList() {
    return this.usersService.gradeList();
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get('project-type')
  @HttpCode(200)
  async projectType() {
    return this.usersService.projectType();
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get('user/menu')
  menuListByRole(@Req() request: any) {
    return this.usersService.menuListByRole(request.user.userId);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get('region')
  @HttpCode(200)
  async regionList() {
    return this.usersService.regionList();
  }

  @Post('forgot')
  @HttpCode(200)
  async sendResetLink(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.usersService.sendResetLink(forgotPasswordDto.email);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Put('update-password')
  @HttpCode(HttpStatus.OK)
  async updatePassword(@Body() dto: UpdatePasswordDto, @Req() req: any) {
    return this.usersService.updatePassword(
      req.user.userId,
      dto.password,
      dto.oldPassword,
    );
  }

  //@UseGuards(JwtDatabaseAuthGuard)
  @UseGuards(JwtAuthGuard)
  @Put('change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(@Body() dto: UpdatePasswordDto, @Req() req: any) {
    return this.usersService.changePassword(req.user.userId, dto.password);
  }

  //@UseGuards(JwtDatabaseAuthGuard)
  @Get('school/:udiseCode')
  async getSchoolByUdiseCode(@Param('udiseCode') udiseCode: string) {
    return this.usersService.fetchSchoolByUdiseCode(udiseCode);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Post('user/:userId')
  statusUpdateUser(
    @Req() request: any,
    @Param('userId') userId: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.usersService.statusUpdateUser(userId, statusDto, request.user);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get('user/:userId')
  getUserByUserId(@Req() request: any, @Param('userId') userId: string) {
    return this.usersService.getUserByUserId(userId, request.user);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Post('user-update/:userId')
  updateUser(
    @Req() request: any,
    @Param('userId') userId: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.updateUser(userId, request.user, updateUserDto);
  }

  @UseGuards(JwtDatabaseAuthGuard)
  @Get('user-list')
  userList(
    @Req() request: any,
    @Query('userTypeId') userTypeId: string,
    @Query('name') name: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.usersService.userList(
      userTypeId,
      name,
      page,
      limit,
      request.user,
    );
  }

  @Get('encrypt/:key')
  @HttpCode(200)
  async encrpytion(@Param('key') key: string) {
    return this.usersService.encrpytion(key);
  }
  @Post('decrypt')
  @HttpCode(200)
  async decryption(@Body() body: { key: string }) {
    return this.usersService.decryption(body.key);
  }

  //@UseGuards(JwtDatabaseAuthGuard)
  @Get('qualification')
  @HttpCode(200)
  async qualificationList() {
    return this.usersService.qualificationList();
  }
}
