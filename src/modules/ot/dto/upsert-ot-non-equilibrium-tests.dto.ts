import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtNonEquilibriumTestsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  nonEquilibriumTests?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
