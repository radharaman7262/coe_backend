import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class CreateCenterDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  address: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^[6-9][0-9]{9}$/, {
    message: 'Phone number must be a valid 10-digit Indian mobile number',
  })
  phone: string;

  @IsOptional()
  @IsString()
  @Matches(/^[0-9]+$/, {
    message: 'adminId must contain only numbers',
  })
  adminId: string;
}
