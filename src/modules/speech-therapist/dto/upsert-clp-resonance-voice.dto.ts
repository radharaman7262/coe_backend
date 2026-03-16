import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpResonanceVoiceDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  typeOfResonance?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  resonanceConsistency?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  voiceQuality?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  pitch?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  loudness?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  nasalTurbulenceSnorting?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}