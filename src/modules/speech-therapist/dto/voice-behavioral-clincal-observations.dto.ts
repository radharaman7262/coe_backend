import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceBehavioralClinicalObservationsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  attentionCompliance?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  eyeContact?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  vocalEffort?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  nonVerbalSigns?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  parentsPerception?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  speakingSituations?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}