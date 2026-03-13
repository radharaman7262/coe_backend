import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtCoordinationDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  coordinationTypes?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
