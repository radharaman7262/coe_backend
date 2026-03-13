import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertOtCognitiveSkillsAssessmentChecklistDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  attention?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  memory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  thinking?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  executiveFunctions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  conceptFormation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
