import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtCognitivePerceptualSkillsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  selectedOptions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
