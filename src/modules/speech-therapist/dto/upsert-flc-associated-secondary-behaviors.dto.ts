import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertFlcAssociatedSecondaryBehaviorsDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  behaviors?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
