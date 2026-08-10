import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './attendance.entity';
import { SaveAttendanceDto } from './dto/attendance.dto';
import { Group } from '../groups/group.entity';
import { Student } from '../students/student.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepo: Repository<Attendance>,
    @InjectRepository(Group)
    private readonly groupRepo: Repository<Group>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  async findByGroupAndDate(groupId: number, date: string) {
    return this.attendanceRepo.find({
      where: { group: { id: groupId }, date },
      relations: ['student'],
    });
  }

  // Bugungi darsga kelmaganlar ro'yhati (bitta guruh uchun)
  async findAbsentees(groupId: number, date: string) {
    const records = await this.findByGroupAndDate(groupId, date);
    return records.filter((r) => !r.present);
  }

  async save(dto: SaveAttendanceDto) {
    const group = await this.groupRepo.findOne({ where: { id: dto.groupId } });
    if (!group) throw new NotFoundException('Guruh topilmadi');

    const results: Attendance[] = [];
    for (const entry of dto.entries) {
      const student = await this.studentRepo.findOne({ where: { id: entry.studentId } });
      if (!student) continue;

      let record = await this.attendanceRepo.findOne({
        where: { group: { id: dto.groupId }, student: { id: entry.studentId }, date: dto.date },
      });
      if (!record) {
        record = this.attendanceRepo.create({ group, student, date: dto.date });
      }
      record.present = entry.present;
      results.push(await this.attendanceRepo.save(record));
    }
    return results;
  }

  async remove(id: number) {
    const record = await this.attendanceRepo.findOne({ where: { id } });
    if (!record) throw new NotFoundException('Davomat yozuvi topilmadi');
    await this.attendanceRepo.remove(record);
    return { deleted: true, id };
  }
}
