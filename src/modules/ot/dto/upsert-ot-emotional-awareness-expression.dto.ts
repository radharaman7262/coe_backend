import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertOtEmotionalAwarenessExpressionDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  behaviors?: any;
  //dto
  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
