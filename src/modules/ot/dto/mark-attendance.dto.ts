import { Type } from 'class-transformer';
import {
  IsOptional,
  IsNumber,
  IsString,
  IsArray,
  ValidateNested,
} from 'class-validator';

export class MarkAttendanceDto {
  @IsNumber()
  slotBookingId: number;

  @IsString()
  remarks: string;

  @IsNumber()
  attendance: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SubGoalIdDto)
  subGoalId?: SubGoalIdDto[];
}

export class SubGoalIdDto {
  @IsString()
  id: string;
}
