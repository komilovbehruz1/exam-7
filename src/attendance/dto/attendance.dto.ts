import { IsArray, IsBoolean, IsDateString, IsInt, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class AttendanceEntryDto {
  @Type(() => Number)
  @IsInt()
  studentId: number;

  @IsBoolean()
  present: boolean;
}

export class SaveAttendanceDto {
  @Type(() => Number)
  @IsInt()
  groupId: number;

  @IsDateString()
  date: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttendanceEntryDto)
  entries: AttendanceEntryDto[];
}
