import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertOtReflexesDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  primitive?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  postural?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  deepTendon?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
