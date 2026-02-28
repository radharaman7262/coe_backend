import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsFineMotorCognitionDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  maturePincerGrasp?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  scribbles?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  copiesCircle?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  identifiesBodyParts?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  tellsAddress?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
