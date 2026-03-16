import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertCpCerebralPalsyHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  birthHistory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  perinatalHistory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  comorbidities?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  medications?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  motorMilestones?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  sensoryProfile?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
