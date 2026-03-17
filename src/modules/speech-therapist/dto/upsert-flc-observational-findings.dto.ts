import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcObservationalFindingsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional() eyeContact?: any;
  @IsOptional() physicalTension?: any;
  @IsOptional() avoidanceBehaviors?: any;
  @IsOptional() associatedMotorBehavior?: any;
  @IsOptional() speechInitiation?: any;
  @IsOptional() speakingSituations?: any;

  @IsOptional()
  percentage?: number;
}
