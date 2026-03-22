import { IsOptional, IsNumber } from 'class-validator';

export class UpsertSsdSpeechPhonologyDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  speechIntelligibility?: any;

  @IsOptional()
  phonemesPresent?: any;

  @IsOptional()
  phonologicalProcessesObserved?: any;

  @IsOptional()
  consistencyOfErrors?: any;

  @IsOptional()
  motorSpeechMarkers?: any;

  @IsOptional()
  casIndicators?: any;

  @IsOptional()
  percentage?: number;
}
