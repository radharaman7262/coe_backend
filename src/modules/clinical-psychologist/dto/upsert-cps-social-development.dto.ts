import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsSocialDevelopmentDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  socialSmile?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  recognisesMother?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  pretendPlay?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  associativePlay?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
