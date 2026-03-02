import { IsOptional, IsString, IsNumber, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsScholasticHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  typeOfSchool?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ageOfEntry?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  schoolingDetails?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  scholasticPerformance?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  attendance?: string;

  @ApiProperty({
    required: false,
    example: { healthIssues: true, familyReasons: false },
  })
  @IsOptional()
  @IsObject()
  reasonsForIrregularity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
