import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpsertOtChiefComplaintDetailAnalysisDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  generalAppearance?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  behaviourPattern?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  activityLevel?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  posture?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  gait?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  obvious?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
