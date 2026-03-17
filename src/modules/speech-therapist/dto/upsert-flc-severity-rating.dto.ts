import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcSeverityRatingDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  stutteringSeverity?: any;

  @IsOptional()
  sldPercentage?: any;

  @IsOptional()
  naturalnessOfSpeech?: any;

  @IsOptional()
  speechRate?: any;

  @IsOptional()
  percentage?: number;
}
