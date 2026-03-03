import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber } from 'class-validator';

export class MapStudentDto {
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty({ each: true })
  toIds: number[];
}
