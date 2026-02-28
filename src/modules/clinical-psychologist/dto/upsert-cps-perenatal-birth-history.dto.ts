import {
  IsOptional,
  IsString,
  IsNumber,
  IsNotEmpty,
  IsObject,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpsertCpsPerenatalBirthHistoryDto {
  // REQUIRED for upsert
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsString()
  conceptionType?: string;

  @IsOptional()
  @IsString()
  bleedingDuringLatePregnancy?: string;

  @IsOptional()
  @IsObject()
  pregnancyHealth?: any;

  @IsOptional()
  @IsString()
  xrayExposure?: string;

  @IsOptional()
  @IsString()
  chiefComplaints?: string;

  @IsOptional()
  @IsString()
  infectionFeverRashStd?: string;

  @IsOptional()
  @IsString()
  historyOfPsychologicalStress?: string;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  motherAgeAtBirth?: number;

  @IsOptional()
  @IsString()
  fetalGrowthRelatedIssues?: string;

  @IsOptional()
  @IsString()
  percentage?: string;
}
