import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertCpAacAlternateModesDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  aacTrial?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  type?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  acceptancePreference?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  communicativeIntent?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
