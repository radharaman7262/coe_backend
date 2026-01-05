import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  ValidateIf,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isValidParentId', async: false })
class IsValidParentIdConstraint implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments) {
    return value !== '0' && value !== '' && value !== null;
  }

  defaultMessage(args: ValidationArguments) {
    return 'parentId must not be "0", empty, or null when isParent is "1"';
  }
}

export class CreateMenuDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  menuLink: string;

  @IsString()
  @IsOptional()
  menuIcon?: string;

  @IsString()
  @IsOptional()
  remarks?: string;

  @IsString()
  @IsOptional()
  priority: string;

  @IsIn(['0', '1'], { message: 'isParent must be either "0" or "1"' })
  isParent: string;

  @ValidateIf((o) => o.isParent === '1')
  @IsString({ message: 'parentId must be a string when isParent is 1' })
  @IsNotEmpty({ message: 'parentId is required when isParent is 1' })
  @Validate(IsValidParentIdConstraint)
  parentId: string;
}
