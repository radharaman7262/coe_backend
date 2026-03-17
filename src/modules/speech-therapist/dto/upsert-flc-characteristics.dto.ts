import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcCharacteristicsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional()
  typeOfDisfluency?: any;

  @IsOptional()
  speechRate?: any;

  @IsOptional()
  clutteringSigns?: any;

  @IsOptional()
  percentage?: number;
}
