import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcImpactFunctionalCommunicationDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  emotionalSocialImpact?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
