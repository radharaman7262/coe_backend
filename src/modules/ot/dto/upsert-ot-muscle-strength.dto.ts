import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtMuscleStrengthDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  upperLimb?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  lowerLimb?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  trunckNeck?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
