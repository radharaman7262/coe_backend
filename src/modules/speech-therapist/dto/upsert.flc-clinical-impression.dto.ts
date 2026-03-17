import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcClinicalImpressionDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  basedOnSpeechSample?: any;

  @IsOptional()
  fluencyDisorderImpact?: any;

  @IsOptional()
  percentage?: number;
}
