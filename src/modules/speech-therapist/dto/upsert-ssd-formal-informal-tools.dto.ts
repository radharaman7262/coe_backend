import { IsOptional, IsNumber } from 'class-validator';

export class UpsertSsdFormalInformalToolsDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  speechSamples?: any;

  @IsOptional()
  formalToolsUsed?: any;

  @IsOptional()
  stimulabilityChecked?: any;

  @IsOptional()
  errorAnalysisMethod?: any;

  @IsOptional()
  percentage?: number;
}
