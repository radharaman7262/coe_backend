import { IsOptional, IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class UpsertSsdRecommendationsDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  therapies?: any;

  @IsOptional()
  @IsString()
  frequency?: string;

  @IsOptional()
  percentage?: number;

  @IsNotEmpty()
  parnetFormId: number;
}
