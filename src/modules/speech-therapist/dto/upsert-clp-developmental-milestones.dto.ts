import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpDevelopmentalMilestonesDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  motorMilestone?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  speechLanguageMilestone?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  socialDevelopment?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  cognitiveConcerns?: string;
  // va

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
