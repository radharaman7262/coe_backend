import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertGslAttentionImpulseControlActivityLevelDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  sustainedAttention?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  taskInitiation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  taskSwitching?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  impulsivity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  hyperactivity?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  responseToInstructions?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
