import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UploadedFile,
  UseInterceptors,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';
import { imageUploadOptions } from '../common/file-upload.util';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  findAll(@Query('groupId') groupId?: string, @Query('search') search?: string) {
    return this.studentsService.findAll(groupId ? +groupId : undefined, search);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Post()
  @UseInterceptors(FileInterceptor('photo', imageUploadOptions))
  create(@Body() dto: CreateStudentDto, @UploadedFile() file?: Express.Multer.File) {
    const photoUrl = file ? `/uploads/${file.filename}` : undefined;
    return this.studentsService.create(dto, photoUrl);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('photo', imageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const photoUrl = file ? `/uploads/${file.filename}` : undefined;
    return this.studentsService.update(id, dto, photoUrl);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.remove(id);
  }
}
