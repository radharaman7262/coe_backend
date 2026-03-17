import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceAcousticAnalysisDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  partWordRepetitions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  jitter?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  shimmer?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  intensity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  maximumPhonationTime?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
