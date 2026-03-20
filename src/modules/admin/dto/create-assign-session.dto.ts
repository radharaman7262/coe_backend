import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  ValidateNested,
} from 'class-validator';

export class AssignSessionDto {
  @ApiProperty()
  @IsNumber()
  slotId: number;

  @ApiProperty({ description: 'Psychologist userId' })
  @IsNumber()
  userId: number;

  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ example: '2026-02-10' })
  @IsString()
  bookingDate: string;

  // @ApiProperty({ required: false })
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  goal?: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  subGoal?: string | null;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  toSpecializationId: number;

  @ApiProperty({ default: 1 })
  @IsNumber()
  @IsOptional()
  sessionType: number;
}
