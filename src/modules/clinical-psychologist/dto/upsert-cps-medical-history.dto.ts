import { IsOptional, IsString, IsNumber, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsMedicalHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  currentPastMedicalConditions?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  allergies?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  majorIllnesses?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  frequentColdFeverEarInfections?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  previousTreatmentsMedications?: string;

  @ApiProperty({
    required: false,
    example: ['Autism', 'ADHD'],
  })
  @IsOptional()
  @IsObject()
  diagnosedDisabilities?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
