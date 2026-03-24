import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class LoginDto {
  @IsNotEmpty()
  @IsString()
  readonly email: string;

  @IsNotEmpty()
  @IsString()
  // @Matches(
  //   /^(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#\$%\^&\*\(\)\-_=\[\]\{\}\|:;,.?])[A-Za-z0-9!@#\$%\^&\*\(\)\-_=\[\]\{\}\|:;,.?]{8,20}$/,
  //   {
  //     message:
  //       'Password must contain at least one lowercase letter, one uppercase letter, one digit, one special character (e.g., !, @, #, $, %, etc.), and be 8 to 20 characters long.',
  //   },
  // )
  readonly password: string;

  @IsOptional()
  @IsString()
  readonly specializationId: string;
}
