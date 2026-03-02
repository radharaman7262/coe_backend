import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsSelfHelpDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  feedsIndependently?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  brushesTeeth?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  bowelControl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  bladderControl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  dressesSelf?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
