import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcRecommendationsDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  therapies?: any;

  @IsOptional()
  frequency?: any;

  @IsOptional()
  percentage?: number;
}
