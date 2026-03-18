import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpFormalInformalToolsUsedDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  speechSample?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  nasometry?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  mirrorSeeScapeChecks?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  formalArticulationTools?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}