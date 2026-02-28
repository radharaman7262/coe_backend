import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpsertCpsPostNatalHistoryDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  infections?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  jaundice?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  feedingIssues?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  headInjury?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  otherComplications?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  vaccination?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  chiefComplaints?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  percentage?: string;
}
