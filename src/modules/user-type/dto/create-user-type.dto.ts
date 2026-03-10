import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { StatusType } from 'src/utils/enums';

export class CreateUserTypeDto {
  @IsNotEmpty()
  @IsString()
  name: string;
}


export class StatusDto {
  @IsOptional()
  @IsEnum(StatusType, {
    message: 'Status must be one of 0 (Inactive), 1 (Active), or 2 (Deleted)',
  })
  status?: StatusType;
}