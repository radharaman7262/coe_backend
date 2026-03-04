import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SpecialEducatorService } from './special-educator.service';
import { CreateSpecialEducatorDto } from './dto/create-special-educator.dto';
import { UpdateSpecialEducatorDto } from './dto/update-special-educator.dto';
import { UpsertSecLanguageReceptiveDto } from './dto/upsert-sec-language-receptive.dto';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/access-control/jwt-auth.guard';

@Controller('special-educator')
export class SpecialEducatorController {
  constructor(
    private readonly specialEducatorService: SpecialEducatorService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('sec-language-receptive')
  @ApiOperation({ summary: 'Upsert SEC Language Receptive' })
  @ApiBody({ type: UpsertSecLanguageReceptiveDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecLanguageReceptive(
    @Body() dto: UpsertSecLanguageReceptiveDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecLanguageReceptive(
      dto,
      loginUserId,
    );
  }
}
