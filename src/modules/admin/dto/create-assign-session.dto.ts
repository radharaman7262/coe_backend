import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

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

  // @ApiProperty({ required: false })
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  goal?: string | null;

  // @ApiProperty({ required: false })
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  subGoal?: string | null;
}
