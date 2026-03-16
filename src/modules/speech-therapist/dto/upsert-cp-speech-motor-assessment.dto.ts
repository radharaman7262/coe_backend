import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertCpSpeechMotorAssessmentDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  respirationPhonation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  articulationIntelligibility?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  prosodyVoice?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
