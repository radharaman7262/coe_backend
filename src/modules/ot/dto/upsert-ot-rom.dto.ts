import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtRomDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  upperExtermity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  lowerExterMity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
