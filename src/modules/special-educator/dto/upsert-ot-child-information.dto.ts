import {
  IsOptional,
  IsString,
  IsNumber,
  IsNotEmpty,
  MaxLength,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpsertOtChildInformationDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  referralSource?: string;

  @IsOptional()
  @IsObject()
  informant?: any;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  modeOfAssessment?: string;
}