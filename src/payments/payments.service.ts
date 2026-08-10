import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { CreatePaymentDto } from './dto/payment.dto';
import { Student } from '../students/student.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
  ) {}

  async findAll(search?: string) {
    const qb = this.paymentRepo
      .createQueryBuilder('payment')
      .leftJoinAndSelect('payment.student', 'student')
      .orderBy('payment.paymentDate', 'DESC');

    if (search)
      qb.andWhere('LOWER(student.fullName) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });

    return qb.getMany();
  }

  async findOne(id: number) {
    const payment = await this.paymentRepo.findOne({
      where: { id },
      relations: ['student'],
    });
    if (!payment) throw new NotFoundException("To'lov topilmadi");
    return payment;
  }

  async create(dto: CreatePaymentDto) {
    const student = await this.studentRepo.findOne({ where: { id: dto.studentId } });
    if (!student) throw new NotFoundException("O'quvchi topilmadi");

    const payment = this.paymentRepo.create({
      student,
      direction: dto.direction,
      teacherName: dto.teacherName,
      paymentDate: dto.paymentDate,
    });
    student.paid = true;
    await this.studentRepo.save(student);
    return this.paymentRepo.save(payment);
  }

  async remove(id: number) {
    const payment = await this.findOne(id);
    await this.paymentRepo.remove(payment);
    return { deleted: true, id };
  }
}
