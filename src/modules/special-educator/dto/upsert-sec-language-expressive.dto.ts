import { IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertSecLanguageExpressiveDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  scores?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
