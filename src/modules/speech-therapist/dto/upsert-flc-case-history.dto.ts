import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcCaseHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional() onsetOfDisfluency?: any;
  @IsOptional() developmentPattern?: any;
  @IsOptional() familyHistoryOfStuttering?: any;
  @IsOptional() speechPatternsHomeSchool?: any;
  @IsOptional() triggerSituations?: any;
  @IsOptional() awarenessOfDisfluency?: any;
  @IsOptional() familyPeersReaction?: any;
  @IsOptional() previousTherapyIfAny?: any;
  @IsOptional() associatedConcerns?: any;

  @IsOptional()
  percentage?: number;
}
