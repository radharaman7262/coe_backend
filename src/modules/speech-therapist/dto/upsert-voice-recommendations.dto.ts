import { IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class UpsertVoiceRecommendationsDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  therapies?: any;

  @IsOptional()
  percentage?: number;

  @IsNotEmpty()
  parnetFormId: number;
}
