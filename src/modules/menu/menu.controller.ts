import {
  Controller,
  Get,
  UseGuards,
  Query,
  Param,
  Post,
  Body,
  Req,
  Put,
} from '@nestjs/common';
import { MenuService } from './menu.service';
import { JwtAuthGuard } from '../auth/guards/auth-roles.guard';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { StatusDto } from '../user-type/dto/create-user-type.dto';
import { MenuQueryDto } from './dto/menuQuery.dto';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Query() query: MenuQueryDto) {
    const { page = 1, limit = 10, search } = query;
    return this.menuService.findAll(page, limit, search);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':menuId')
  findOne(@Param('menuId') menuId: string) {
    return this.menuService.findOne(+menuId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  menuCreate(@Body() createMenuDto: CreateMenuDto, @Req() request: any) {
    return this.menuService.create(createMenuDto, request.user);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':menuId')
  updateMenu(
    @Req() request: any,
    @Param('menuId') menuId: string,
    @Body() updateMenuDto: UpdateMenuDto,
  ) {
    return this.menuService.updateMenu(menuId, updateMenuDto, request.user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('status/:menuId')
  statusUpdateMenu(
    @Req() request: any,
    @Param('menuId') menuId: string,
    @Body() statusDto: StatusDto,
  ) {
    return this.menuService.statusUpdateMenu(menuId, statusDto, request.user);
  }
}
