import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertGslSpeechVoiceOroMotorProfileDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  speechPhonology?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  fluency?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  voice?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  oroMotorMechanism?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
