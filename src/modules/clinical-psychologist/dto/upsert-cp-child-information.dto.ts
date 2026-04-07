import {
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpsertCpChildInformationDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  referredBy?: string;

  @IsOptional()
  @IsDateString()
  dateOfVisit?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  informantNameRelationship?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  reliabilityOfInformant?: string;

  @IsOptional()
  @IsString()
  chiefComplaints?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  ageWhenProblemRecognized?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  onset?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  course?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  progress?: string;

  @IsOptional()
  @IsString()
  predisposingFactors?: string;

  @IsOptional()
  @IsString()
  precipitatingFactors?: string;

  @IsOptional()
  @IsString()
  perpetuatingFactors?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  contact?: string;

  @IsOptional()
  @IsString()
  fatherQualification?: string;

  @IsOptional()
  @IsString()
  motherQualification?: string;

  @IsOptional()
  @IsString()
  languageSpoken?: string;

  @IsOptional()
  @IsString()
  briefHistory?: string;
}
