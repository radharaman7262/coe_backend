import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class UpsertCpRecommendationsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  therapies?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  therapyFrequency?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;

  @ApiProperty({ required: false })
  @IsNotEmpty()
  parnetFormId: number;
}
