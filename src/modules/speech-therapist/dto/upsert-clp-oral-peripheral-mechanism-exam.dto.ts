import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpOralPeripheralMechanismExamDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  structure?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  function?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  vegetativeSkills?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
