import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsGrossMotorDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  neckHolding?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  standsAlone?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  walksAlone?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  runsWalksUpDown?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ridesTricycle?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
