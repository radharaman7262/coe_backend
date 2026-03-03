import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsGeneralObservationDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  generalAppearanceBehaviour?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  spontaneousMobilityActivityLevel?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  speech?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  affectiveBehavior?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  attentionSpanDistractibility?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  intellectualCapacity?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  motivationalInsight?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
