import { IsOptional, IsNumber } from 'class-validator';

export class UpsertSsdCommunicationProfileDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  receptiveLanguage?: any;

  @IsOptional()
  expressiveLanguage?: any;

  @IsOptional()
  pragmaticSkills?: any;

  @IsOptional()
  percentage?: number;
}
