import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtMuscleToneDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  shoulder?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  elbow?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  finger?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  wrist?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  hip?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  knee?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  ankle?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
