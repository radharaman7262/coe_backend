import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertGslProvisionalDiagnosisDto {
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
