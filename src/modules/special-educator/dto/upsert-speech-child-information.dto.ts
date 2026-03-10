import {
  IsOptional,
  IsString,
  IsNumber,
  IsNotEmpty,
  MaxLength,
  IsObject,
} from 'class-validator';
import { Type } from 'class-transformer';

export class UpsertSpeechChildInformationDto {
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  primaryConcern?: string;

  @IsOptional()
  @IsObject()
  diagnosis?: any;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  languageAtHome?: string;
}
