import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class SubGoalDto {
  @IsString()
  title: string;
}

export class CreateStudentGoalDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty()
  @IsString()
  behavior: string;

  @ApiProperty()
  @IsString()
  accuracy: string;

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty()
  @IsNumber()
  levelId: number;

  @ApiProperty()
  @IsNumber()
  durationId: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubGoalDto)
  subGoals: SubGoalDto[];
}
