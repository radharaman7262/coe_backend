import { IsOptional, IsIn, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class GetStudentsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsIn([0, 1, 2], { message: 'Status must be 0, 1, or 2' })
  status?: number;

  @IsOptional()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;
}