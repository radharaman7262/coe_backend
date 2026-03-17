import { IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class UpsertFlcRecommendationsDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  therapies?: any;

  @IsOptional()
  frequency?: any;

  @IsOptional()
  percentage?: number;

  @IsNotEmpty()
  parnetFormId: number;
}
