import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcFormalInformalAssessmentsUsedDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional() speechSamplesMultipleContexts?: any;
  @IsOptional() stutteringSeverityInstrument?: any;
  @IsOptional() parentTeacherRatingScales?: any;
  @IsOptional() observationalChecklists?: any;

  @IsOptional()
  percentage?: number;
}
