import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpsertOtClassroomBehaviourDto {
  @IsNumber()
  studentId: number;

  @IsOptional()
  general?: any; // JSON (checkbox data)

  @IsOptional()
  @IsString()
  comments?: string;

  @IsOptional()
  percentage?: number;
}
