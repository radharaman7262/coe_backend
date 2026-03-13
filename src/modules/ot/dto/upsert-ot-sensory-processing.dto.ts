import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpsertOtSensoryProcessingDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional()
  tactile?: any;

  @IsOptional()
  vestibular?: any;

  @IsOptional()
  proprioception?: any;

  @IsOptional()
  auditory?: any;

  @IsOptional()
  visual?: any;

  @IsOptional()
  olfactory?: any;

  @IsOptional()
  gustatory?: any;

  @IsOptional()
  interoception?: any;

  @IsOptional()
  @IsString()
  additionalComments?: string;

  @IsOptional()
  percentage?: number;
}
