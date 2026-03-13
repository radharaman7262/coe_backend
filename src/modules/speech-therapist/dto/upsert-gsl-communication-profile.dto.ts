import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertGslCommunicationProfileDto {

  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  receptiveLanguage?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  expressiveLanguage?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  pragmaticsSocial?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}