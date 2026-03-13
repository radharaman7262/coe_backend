import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtGraspDevelopmentDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  graspDevelopment?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
