import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';

class SpecializationItemDto {
  @IsNotEmpty()
  @IsString()
  id: string;
}

export class CreateCenterAdminDto {
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  lastName: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^[6-9][0-9]{9}$/, {
    message: 'Phone number must be a valid 10-digit Indian mobile number',
  })
  phone: string;

  @IsNotEmpty()
  @IsString()
  email: string;

  @IsNotEmpty()
  @IsString()
  roleId: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpecializationItemDto)
  specialization: SpecializationItemDto[];

  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @Matches(/^[0-9]+$/, {
    message: 'centerId must contain only numbers',
  })
  centerId?: string;
}

export class UpdateCenterAdminDto {
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  lastName: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^[6-9][0-9]{9}$/, {
    message: 'Phone number must be a valid 10-digit Indian mobile number',
  })
  phone: string;

  @IsNotEmpty()
  @IsString()
  email: string;

  @IsNotEmpty()
  @IsString()
  roleId: string;

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SpecializationItemDto)
  specialization: SpecializationItemDto[];

  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsOptional()
  @Matches(/^[0-9]+$/, {
    message: 'centerId must contain only numbers',
  })
  centerId?: string;
}
