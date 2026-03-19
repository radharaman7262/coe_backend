import { IsOptional, IsNumber } from 'class-validator';

export class UpsertSsdOralPeripheralMechanismExaminationDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  structure?: any;

  @IsOptional()
  function?: any;

  @IsOptional()
  vegetativeSkills?: any;

  @IsOptional()
  percentage?: number;
}
