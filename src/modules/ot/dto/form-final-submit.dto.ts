import { IsOptional, IsNumber, IsString } from 'class-validator';

export class FormFinalSubmitDto {
  @IsNumber()
  studentId: number;
}
