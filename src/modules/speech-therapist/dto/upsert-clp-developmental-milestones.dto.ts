import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpDevelopmentalMilestonesDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  typeOfCleft?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  dateOfDiagnosis?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  surgicalInterventions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  hearingStatus?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  entReportsAudiology?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  feedingHistoryInfancy?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  comorbidities?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}