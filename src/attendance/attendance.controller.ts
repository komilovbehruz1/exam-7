import { Controller, Get, Post, Delete, Param, Body, Query, ParseIntPipe } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { SaveAttendanceDto } from './dto/attendance.dto';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Get()
  findByGroupAndDate(@Query('groupId', ParseIntPipe) groupId: number, @Query('date') date: string) {
    return this.attendanceService.findByGroupAndDate(groupId, date);
  }

  @Get('absentees')
  findAbsentees(@Query('groupId', ParseIntPipe) groupId: number, @Query('date') date: string) {
    return this.attendanceService.findAbsentees(groupId, date);
  }

  @Post()
  save(@Body() dto: SaveAttendanceDto) {
    return this.attendanceService.save(dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.attendanceService.remove(id);
  }
}
