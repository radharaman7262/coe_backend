import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceAcousticAnalysisDto {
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
