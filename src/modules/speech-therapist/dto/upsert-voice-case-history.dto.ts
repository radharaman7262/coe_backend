import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceCaseHistoryVoiceSpecificDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  onsetOfVoiceIssue?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  durationOfSymptoms?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  course?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  natureOfConcern?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  associatedSymptoms?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  vocalMisuseAbuseHabits?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  medicalHistory?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  developmentalConcernsComorbidities?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  familyHistoryVoiceHearingSpeechIssues?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  hearingStatus?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}