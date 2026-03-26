import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Req,
  Put,
  Delete,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
@UseGuards(JwtAuthGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  findAll(@Req() req: Request) {
    const userId = (req as any).user?.userId;
    return this.rolesService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolesService.findOne(id);
  }

  @Post()
  create(@Body() createRoleDto: CreateRoleDto, @Req() request: any) {
    const uid = Number(request?.user?.userId) || null;
    return this.rolesService.create(createRoleDto, uid);
  }

  @Put(':roleId')
  update(
    @Req() request: any,
    @Param('roleId') roleId: string,
    @Body() updateRoleDto: UpdateRoleDto,
  ) {
    return this.rolesService.update(roleId, updateRoleDto, request.user);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.rolesService.remove(id);
  }

  @Post('status/:id/:status')
  async updateStatus(
    @Req() request: any,
    @Param('id') id: string,
    @Param('status') status: string,
  ) {
    const uid = Number(request?.user?.userId) || null;
    return this.rolesService.updateStatus(id, +status, uid);
  }

  @Get('specialization/:roleId')
  async specializationByRoleId(
    @Param('roleId') roleId: string,
    @Req() request: any,
  ) {
    const uid = request?.user?.userId;
    return this.rolesService.specializationByRoleId(roleId, uid);
  }
}
