import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other',
}

export class CreateStaffDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  phone: string;

  @ApiProperty({ enum: Gender })
  @IsEnum(Gender)
  gender: string;

  @ApiProperty({ description: 'Role ID (Admin / Psychologist / Staff)' })
  @IsNumber()
  roleId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  languages?: number[];

  @ApiProperty({ required: false })
  @IsOptional()
  specializations?: number[];

  @ApiProperty()
  @IsString()
  totalYearExperience?: string;
}
