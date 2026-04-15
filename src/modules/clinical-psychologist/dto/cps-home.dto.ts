import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpsertHomeDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @IsOptional()
  @IsString()
  parental?: string;

  @IsOptional()
  @IsString()
  consistency?: string;

  @IsOptional()
  @IsString()
  discipline?: string;

  @IsOptional()
  @IsString()
  approval?: string;

  @IsOptional()
  @IsString()
  protectiveness?: string;

  @IsOptional()
  @IsString()
  deviance?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  childExpectation?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  familyDynamics?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
