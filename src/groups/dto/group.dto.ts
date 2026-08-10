import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateGroupDto {
  @IsNotEmpty()
  @IsString()
  direction: string;

  @IsNotEmpty()
  @IsString()
  days: string;

  @IsNotEmpty()
  @IsString()
  time: string;

  @IsNotEmpty()
  @IsString()
  teacherName: string;

  @IsNotEmpty()
  @IsString()
  teacherPhone: string;
}

export class UpdateGroupDto {
  @IsOptional()
  @IsString()
  direction?: string;

  @IsOptional()
  @IsString()
  days?: string;

  @IsOptional()
  @IsString()
  time?: string;

  @IsOptional()
  @IsString()
  teacherName?: string;

  @IsOptional()
  @IsString()
  teacherPhone?: string;
}
