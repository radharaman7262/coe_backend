import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsSocialEnvironmentalHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  peerRelationships?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  interactionWithAdults?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  behavioralIssues?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  interestsAndHobbies?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  sleepingHabits?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  screenTime?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  adaptabilityToChanges?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
