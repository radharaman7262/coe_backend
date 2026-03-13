import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtEquilibriumTestsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  equilibriumTests?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
