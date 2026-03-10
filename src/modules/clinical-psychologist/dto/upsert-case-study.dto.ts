import {
  IsNumber,
  IsOptional,
  IsString,
  IsIn,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';
import { Column } from 'typeorm';

export class UpsertCaseStudyDto {
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsOptional()
  @IsNumber()
  refUserId?: number;

  @Column({
    type: 'tinyint',
    width: 1,
    nullable: true,
  })
  nicu: number;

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
