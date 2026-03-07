import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpsertOtChiefComplaintsObservationsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  chiefComplaints?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  generalObservation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
