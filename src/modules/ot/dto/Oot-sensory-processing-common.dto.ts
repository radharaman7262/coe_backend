import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpsertOtSensoryProcessingCommonDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional()
  data?: any;

  @IsOptional()
  percentage?: number;
}
