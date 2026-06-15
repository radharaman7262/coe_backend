import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class AssignCaseManagerDto {
  @ApiProperty({ example: 1, description: 'Student ID' })
  @IsNotEmpty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ example: 2, description: 'User ID of the new Case Manager' })
  @IsNotEmpty()
  @IsNumber()
  caseManagerId: number;
}
