import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsPlayHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  playBehaviour?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  playPreference?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  knowledgeOfGames?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  behaviourInGroup?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  specialLikesDislikes?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  playPreferenceNote?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
