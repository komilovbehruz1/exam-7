import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto, UpdateStudentDto } from './dto/student.dto';
import { Group } from '../groups/group.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
    @InjectRepository(Group)
    private readonly groupRepo: Repository<Group>,
  ) {}

  async findAll(groupId?: number, search?: string) {
    const qb = this.studentRepo
      .createQueryBuilder('student')
      .leftJoinAndSelect('student.group', 'group')
      .orderBy('student.id', 'DESC');

    if (groupId) qb.andWhere('group.id = :groupId', { groupId });
    if (search)
      qb.andWhere('LOWER(student.fullName) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });

    return qb.getMany();
  }

  async findOne(id: number) {
    const student = await this.studentRepo.findOne({
      where: { id },
      relations: ['group'],
    });
    if (!student) throw new NotFoundException("O'quvchi topilmadi");
    return student;
  }

  async create(dto: CreateStudentDto, photoUrl?: string) {
    const student = this.studentRepo.create({
      fullName: dto.fullName,
      phone: dto.phone,
      photoUrl,
    });
    if (dto.groupId) {
      const group = await this.groupRepo.findOne({ where: { id: dto.groupId } });
      if (!group) throw new NotFoundException('Guruh topilmadi');
      student.group = group;
    }
    return this.studentRepo.save(student);
  }

  async update(id: number, dto: UpdateStudentDto, photoUrl?: string) {
    const student = await this.findOne(id);
    if (dto.fullName !== undefined) student.fullName = dto.fullName;
    if (dto.phone !== undefined) student.phone = dto.phone;
    if (dto.paid !== undefined) student.paid = dto.paid;
    if (dto.isActive !== undefined) student.isActive = dto.isActive;
    if (photoUrl) student.photoUrl = photoUrl;
    if (dto.groupId !== undefined) {
      const group = await this.groupRepo.findOne({ where: { id: dto.groupId } });
      if (!group) throw new NotFoundException('Guruh topilmadi');
      student.group = group;
    }
    return this.studentRepo.save(student);
  }

  async remove(id: number) {
    const student = await this.findOne(id);
    await this.studentRepo.remove(student);
    return { deleted: true, id };
  }
}
