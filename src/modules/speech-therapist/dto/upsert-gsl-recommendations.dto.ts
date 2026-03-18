import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class UpsertGslRecommendationsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  therapies?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  referralTo?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;

  @ApiProperty({ required: true })
  @IsNotEmpty()
  parnetFormId: number;
}
