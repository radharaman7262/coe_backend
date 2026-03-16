import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpRecommendationsDto {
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
}
