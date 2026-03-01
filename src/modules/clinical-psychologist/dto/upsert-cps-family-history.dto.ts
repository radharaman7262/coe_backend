import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsFamilyHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  familyType?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  socioeconomicStatus?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  historyOfIllness?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  numberOfSiblings?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  primaryCaregivers?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  familyHistorySpeechHearingDevDelay?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  consanguinity?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  familyGenogram?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
