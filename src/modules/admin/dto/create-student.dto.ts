import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsDateString,
  IsArray,
  Matches,
  IsIn,
  IsEnum,
} from 'class-validator';
import { SchoolType } from 'src/utils/enums';

export class CreateStudentDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  gender: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, {
    message: 'DOB must be in YYYY-MM-DD format.',
  })
  dob?: string;

  @IsOptional()
  @IsString()
  udiseCode?: string;

  @IsOptional()
  @IsString()
  schoolName?: string;

  @IsOptional()
  @IsString()
  gradeId?: string;

  @IsOptional()
  @IsNumber()
  languageId?: number;

  @IsNotEmpty()
  @IsString()
  difficulties?: string;

  @IsOptional()
  @IsString()
  familyType?: string;

  @IsOptional()
  @IsString()
  siblings?: string;

  @IsOptional()
  @IsString()
  fatherName?: string;

  @IsOptional()
  @IsNumber()
  fatherAge?: number;

  @IsOptional()
  @IsString()
  fatherOccupation?: string;

  @IsOptional()
  @IsString()
  fatherPhone?: string;

  @IsOptional()
  @IsString()
  motherName?: string;

  @IsOptional()
  @IsNumber()
  motherAge?: number;

  @IsOptional()
  @IsString()
  motherOccupation?: string;

  @IsOptional()
  @IsString()
  motherPhone?: string;

  @IsOptional()
  @IsEnum(SchoolType)
  @Type(() => Number)
  schoolType?: number;

  @IsNotEmpty()
  @IsNumber()
  stateId: number;

  @IsNotEmpty()
  @IsString()
  stateName: string;

  @IsNotEmpty()
  @IsNumber()
  districtId: number;

  @IsNotEmpty()
  @IsString()
  districtName: string;

  @IsNotEmpty()
  @IsNumber()
  blockId: number;

  @IsNotEmpty()
  @IsString()
  blockName: string;

  @IsOptional()
  @IsString()
  address: string;

  @IsOptional()
  @Matches(/^[0-9]{6}$/, {
    message: 'Pincode must be exactly 6 digits',
  })
  pincode: string;

  @IsOptional()
  @IsNumber()
  caseManagerId?: number;
}
