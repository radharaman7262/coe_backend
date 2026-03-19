import { IsOptional, IsNumber } from 'class-validator';

export class UpsertSsdDiagnosticImpressionDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  speechDiagnosis?: any;

  @IsOptional()
  languageProfile?: any;

  @IsOptional()
  functionalCommunication?: any;

  @IsOptional()
  percentage?: number;
}
