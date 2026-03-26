import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';

export class UpsertHomeDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  data?: string;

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
