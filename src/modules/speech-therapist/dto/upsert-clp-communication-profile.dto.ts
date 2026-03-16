import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertClpCommunicationProfileClpDto {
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
  pragmaticSkills?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
