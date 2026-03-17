import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertCpDiagnosticImpressionDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  motorSpeechDisorderSuspected?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  languageProfile?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  communicationIntent?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  speechIntelligibility?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  functionalCommunication?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
