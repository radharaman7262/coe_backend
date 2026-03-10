import { IsOptional, IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpsertCpsNeonatalHistoryDto {
  @ApiProperty({ example: 23 })
  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  term?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  typeOfDelivery?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  complicationsDuringBirth?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  headInjuryDuringBirth?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  birthWeight?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  birthCry?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  nicuStay?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  nicuStayDuration?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  birthPositionTetheredCord?: string;

  // ✅ Percentage as STRING (as you requested)
  @ApiPropertyOptional({ example: '45' })
  @IsOptional()
  @IsString()
  percentage?: string;
}
