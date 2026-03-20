import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class BookingSlotDto {
  @ApiProperty({ example: '2026-03-20' })
  @IsString()
  @IsNotEmpty()
  bookingDate: string;

  @ApiProperty({ type: [Number], example: [1, 2, 3] })
  @IsArray()
  @IsNumber({}, { each: true })
  @IsNotEmpty()
  slotIds: number[];
}

export class AssignMultiSlotDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  studentId: number;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @ApiProperty({ type: [BookingSlotDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BookingSlotDto)
  @IsNotEmpty()
  bookings: BookingSlotDto[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  goal?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  subGoal?: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  toSpecializationId: number;

  @ApiProperty({ default: 1 })
  @IsNumber()
  @IsOptional()
  sessionType: number;
}
