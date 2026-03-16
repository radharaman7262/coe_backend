import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertCpProvisionalDiagnosisDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  diagnosis?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
