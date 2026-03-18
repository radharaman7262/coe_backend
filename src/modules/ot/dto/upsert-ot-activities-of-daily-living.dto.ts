import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpsertOtActivitiesOfDailyLivingDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  general?: any;

  @IsOptional()
  @IsString()
  comments?: string;

  @IsOptional()
  percentage?: number;
}
