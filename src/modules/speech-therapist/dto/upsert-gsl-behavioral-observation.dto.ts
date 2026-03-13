import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertGslBehavioralObservationDto {

  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  alertness?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  eyeContact?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  jointAttention?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  imitation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  sittingTolerance?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  sensoryBehaviors?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  transitions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  emotionalRegulation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}