import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertOtPerceptualSkillsAssessmentChecklistDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  data?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
