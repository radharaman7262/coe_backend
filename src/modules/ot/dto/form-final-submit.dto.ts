import { IsOptional, IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class FormFinalSubmitDto {
  @IsNumber()
  @IsNotEmpty()
  studentId: number;
}
