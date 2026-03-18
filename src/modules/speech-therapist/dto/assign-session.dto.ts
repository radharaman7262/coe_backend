// import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';

// class SlotItem {
//   @IsNumber()
//   slotId: number;

//   @IsString()
//   bookingDate: string; // "YYYY-MM-DD"
// }

// export class AssignSessionDto {
//   @IsNumber()
//   userId: number;

//   @IsNumber()
//   studentId: number;

//   @IsArray()
//   slots: {
//     bookingDate: string;
//     slotIds: number[];
//   }[];

//   @IsOptional()
//   @IsString()
//   notes?: string;

//   @IsOptional()
//   @IsString()
//   goal?: string;

//   @IsOptional()
//   @IsString()
//   subGoal?: string;

//   @IsNumber()
//   toSpecializationId: number;

//   @IsOptional()
//   @IsNumber()
//   sessionType?: number; // default = 1
// }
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
}
