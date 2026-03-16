import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertOtCommunicationSkillsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  general?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  comments?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
