import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { OtService } from './ot.service';
import { CreateOtDto } from './dto/create-ot.dto';
import { UpdateOtDto } from './dto/update-ot.dto';
import { JwtAuthGuard } from '../auth/access-control/jwt-auth.guard';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UpsertOtChiefComplaintsObservationsDto } from './dto/upsert-ot-chief-complaints-observations.dto';
import { UpsertOtChiefComplaintDetailAnalysisDto } from './dto/upsert-ot-chief-complaint-detail-analysis.dto';
import { UpsertOtGrossMotorSkillsDto } from './dto/upsert-ot-gross-motor-skills.dto';
import { UpsertOtMuscleToneDto } from './dto/upsert-ot-muscle-tone.dto';
import { UpsertOtMuscleStrengthDto } from './dto/upsert-ot-muscle-strength.dto';
import { UpsertOtRomDto } from './dto/upsert-ot-rom.dto';
import { UpsertOtBalanceDto } from './dto/upsert-ot-balance.dto';
import { UpsertOtSpeedAgilityDto } from './dto/upsert-ot-speed-agility.dto';

@Controller('ot')
export class OtController {
  @UseGuards(JwtAuthGuard)
  @Post('chief-complaints-observations')
  @ApiOperation({ summary: 'Upsert OT Chief Complaints & Observations' })
  @ApiBody({ type: UpsertOtChiefComplaintsObservationsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtChiefComplaintsObservations(
    @Body() dto: UpsertOtChiefComplaintsObservationsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtChiefComplaintsObservations(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('chief-complaint-detail-analysis')
  @ApiOperation({ summary: 'Upsert OT Chief Complaint Detail Analysis' })
  @ApiBody({ type: UpsertOtChiefComplaintDetailAnalysisDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtChiefComplaintDetailAnalysis(
    @Body() dto: UpsertOtChiefComplaintDetailAnalysisDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtChiefComplaintDetailAnalysis(
      dto,
      loginUserId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('gross-motor-skills')
  @ApiOperation({ summary: 'Upsert OT Gross Motor Skills' })
  @ApiBody({ type: UpsertOtGrossMotorSkillsDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtGrossMotorSkills(
    @Body() dto: UpsertOtGrossMotorSkillsDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtGrossMotorSkills(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('ot-muscle-tone')
  @ApiOperation({ summary: 'Upsert OT Muscle Tone' })
  @ApiBody({ type: UpsertOtMuscleToneDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtMuscleTone(
    @Body() dto: UpsertOtMuscleToneDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtMuscleTone(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('ot-muscle-strength')
  @ApiOperation({ summary: 'Upsert OT Muscle Strength' })
  @ApiBody({ type: UpsertOtMuscleStrengthDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtMuscleStrength(
    @Body() dto: UpsertOtMuscleStrengthDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtMuscleStrength(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('ot-rom')
  @ApiOperation({ summary: 'Upsert OT ROM Assessment' })
  @ApiBody({ type: UpsertOtRomDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtRom(@Body() dto: UpsertOtRomDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtRom(dto, loginUserId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('ot-balance')
  @ApiOperation({ summary: 'Upsert OT Balance Assessment' })
  @ApiBody({ type: UpsertOtBalanceDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtBalance(@Body() dto: UpsertOtBalanceDto, @Req() req: any) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtBalance(dto, loginUserId);
  }
  // New endpoint for OT Speed & Agility
  @UseGuards(JwtAuthGuard)
  @Post('ot-speed-agility')
  @ApiOperation({ summary: 'Upsert OT Speed & Agility' })
  @ApiBody({ type: UpsertOtSpeedAgilityDto })
  @ApiResponse({ status: 200, description: 'Success' })
  async upsertOtSpeedAgility(
    @Body() dto: UpsertOtSpeedAgilityDto,
    @Req() req: any,
  ) {
    const loginUserId = req.user.userId;

    return this.otService.upsertOtSpeedAgility(dto, loginUserId);
  }

  constructor(private readonly otService: OtService) {}

  @UseGuards(JwtAuthGuard)
  @Get('stats')
  async dashboardStats(@Req() request: any) {
    const userId = +request?.user?.userId;
    return {
      assignedStudents: '23',
      goalNotSet: '7',
      assessmentPending: '2',
    };
  }
}
