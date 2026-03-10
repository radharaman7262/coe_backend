import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtBalanceDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  lowerextermity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
