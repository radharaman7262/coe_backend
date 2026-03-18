import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceAerodynamicPhysiologicalAspectsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  breathSupport?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  phonationRespirationCoordination?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  maximumPhonationTime?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  szRatio?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  tensionDuringPhonation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  restBreathingMismatch?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
