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
import { UpsertSecLanguageExpressiveDto } from './dto/upsert-sec-language-expressive.dto';
import { UpsertSecVisualPerceptionDto } from './entities/upsert-sec-visual-perception.dto';
import { UpsertSecWritingDto } from './dto/upsert-sec-writing.dto';
import { UpsertSecFunctionalReadingDto } from './dto/upsert-sec-functional-reading.dto';
import { UpsertSecReadingSkillsDto } from './dto/upsert-sec-reading-skills.dto';
import { UpsertSecMathematicalSkillsDto } from './dto/upsert-sec-mathematical-skills.dto';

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

  @UseGuards(JwtAuthGuard)
  @Post('sec-language-expressive')
  @ApiOperation({ summary: 'Upsert SEC Language Expressive' })
  @ApiBody({ type: UpsertSecLanguageExpressiveDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecLanguageExpressive(
    @Body() dto: UpsertSecLanguageExpressiveDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecLanguageExpressive(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('sec-visual-perception')
  @ApiOperation({ summary: 'Upsert SEC Visual Perception' })
  @ApiBody({ type: UpsertSecVisualPerceptionDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecVisualPerception(
    @Body() dto: UpsertSecVisualPerceptionDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecVisualPerception(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('sec-writing')
  @ApiOperation({ summary: 'Upsert SEC Writing' })
  @ApiBody({ type: UpsertSecWritingDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecWriting(@Body() dto: UpsertSecWritingDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecWriting(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('sec-functional-reading')
  @ApiOperation({ summary: 'Upsert SEC Functional Reading' })
  @ApiBody({ type: UpsertSecFunctionalReadingDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecFunctionalReading(
    @Body() dto: UpsertSecFunctionalReadingDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecFunctionalReading(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('sec-reading-skills')
  @ApiOperation({ summary: 'Upsert SEC Reading Skills' })
  @ApiBody({ type: UpsertSecReadingSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecReadingSkills(
    @Body() dto: UpsertSecReadingSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecReadingSkills(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('sec-mathematical-skills')
  @ApiOperation({ summary: 'Upsert SEC Mathematical Skills' })
  @ApiBody({ type: UpsertSecMathematicalSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertSecMathematicalSkills(
    @Body() dto: UpsertSecMathematicalSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.specialEducatorService.upsertSecMathematicalSkills(
      dto,
      loginUserId,
    );
  }
}
