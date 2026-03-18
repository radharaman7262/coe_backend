import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpSpeechArticulationDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  speechIntelligibility?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  articulationErrors?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  specificErrorSounds?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  compensatoryArticulationPatterns?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  nasalEmission?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  pressureConsonantProduction?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  oralNasalContrastTesting?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
