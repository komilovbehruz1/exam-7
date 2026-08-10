import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';

@Controller('stats')
export class StatsController {
  constructor(
    @InjectRepository(Student) private readonly studentRepo: Repository<Student>,
    @InjectRepository(Group) private readonly groupRepo: Repository<Group>,
  ) {}

  @Get('summary')
  async summary() {
    const totalStudents = await this.studentRepo.count();
    const totalGroups = await this.groupRepo.count();
    const leftStudents = await this.studentRepo.count({ where: { isActive: false } });
    const teachers = await this.groupRepo
      .createQueryBuilder('group')
      .select('DISTINCT group.teacherName')
      .getRawMany();

    return {
      totalStudents,
      totalGroups,
      leftStudents,
      totalTeachers: teachers.length,
    };
  }

  @Get('monthly')
  async monthly() {
    const rows = await this.studentRepo
      .createQueryBuilder('student')
      .select(`TO_CHAR(student.createdAt, 'Mon')`, 'month')
      .addSelect('COUNT(*)', 'total')
      .groupBy('month')
      .getRawMany();
    return rows;
  }
}
