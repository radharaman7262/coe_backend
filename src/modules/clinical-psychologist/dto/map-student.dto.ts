import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class TherapistAssignmentDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  toId: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  toSpecializationId: number;
}

export class MapStudentDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @ApiProperty({ type: [TherapistAssignmentDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TherapistAssignmentDto)
  @IsNotEmpty()
  assignments: TherapistAssignmentDto[];
}
