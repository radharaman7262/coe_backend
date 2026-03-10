import { IsInt, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class FormItemDto {
  @IsInt()
  id: number;
}

export class SelectMultipleFormsDto {
  @IsInt()
  studentId: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FormItemDto)
  formId: FormItemDto[];
}
