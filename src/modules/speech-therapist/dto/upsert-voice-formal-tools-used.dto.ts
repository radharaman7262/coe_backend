import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceFormalToolsUsedDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  voiceSpeechAssessmentTools?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
