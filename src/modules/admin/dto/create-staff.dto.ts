import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateStaffDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @IsOptional()
  userTypeId?: number;

  @ApiProperty()
  @IsString()
  phone: string;

  @ApiProperty()
  @IsString()
  gender: string;

  @ApiProperty()
  @IsNumber()
  experience: number;

  @ApiProperty({ description: 'Role ID (Admin / Psychologist / Staff)' })
  @IsNumber()
  roleId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  languages?: number[];

  @ApiProperty({ required: false })
  @IsOptional()
  specializations?: number[];
}
