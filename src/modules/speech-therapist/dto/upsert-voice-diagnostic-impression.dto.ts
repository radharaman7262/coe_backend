import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceDiagnosticImpressionDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  voiceDisorderType?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
