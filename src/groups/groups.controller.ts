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
import { GroupsService } from './groups.service';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';
import { imageUploadOptions } from '../common/file-upload.util';

@Controller('groups')
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.groupsService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.groupsService.findOne(id);
  }

  @Post()
  @UseInterceptors(FileInterceptor('teacherPhoto', imageUploadOptions))
  create(
    @Body() dto: CreateGroupDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const teacherPhotoUrl = file ? `/uploads/${file.filename}` : undefined;
    return this.groupsService.create(dto, teacherPhotoUrl);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('teacherPhoto', imageUploadOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGroupDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const teacherPhotoUrl = file ? `/uploads/${file.filename}` : undefined;
    return this.groupsService.update(id, dto, teacherPhotoUrl);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.groupsService.remove(id);
  }
}
