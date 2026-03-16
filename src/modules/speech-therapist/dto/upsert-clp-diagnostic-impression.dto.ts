import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpDiagnosticImpressionDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  speechDiagnosis?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  languageDiagnosis?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  functionalCommunication?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}