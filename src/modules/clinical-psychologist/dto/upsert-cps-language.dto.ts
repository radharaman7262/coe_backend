import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsLanguageDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  babbling?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  disyllables?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  twoThreeWordSentences?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  knowsFullNameGender?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  tellsStoryPoem?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  askMeaningOfWords?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
