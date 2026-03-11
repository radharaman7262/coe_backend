import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtInHandManipulationDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  inHandManupulation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
