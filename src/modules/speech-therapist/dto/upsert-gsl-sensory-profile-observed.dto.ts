import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertGslSensoryProfileObservedDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  auditory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  visual?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  tactile?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  vestibular?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  oralSensory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  overstimulation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
