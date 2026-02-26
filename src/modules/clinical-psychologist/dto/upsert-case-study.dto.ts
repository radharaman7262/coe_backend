import {
  IsNumber,
  IsOptional,
  IsString,
  IsIn,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class UpsertCaseStudyDto {
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsNumber()
  refUserId?: number;

  @IsOptional()
  @IsIn([0, 1])
  nicu?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  duration?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  informant?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  modeOfAssessment?: string;

  @IsOptional()
  @IsNumber()
  @IsIn([0, 1])
  status?: number;
}
