import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Group } from '../groups/group.entity';
import { Payment } from '../payments/payment.entity';
import { Attendance } from '../attendance/attendance.entity';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fullName: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  photoUrl: string;

  @Column({ default: false })
  paid: boolean;

  @Column({ default: false })
  isActive: boolean; // false = tark etgan

  @ManyToOne(() => Group, (group) => group.students, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  group: Group;

  @OneToMany(() => Payment, (payment) => payment.student)
  payments: Payment[];

  @OneToMany(() => Attendance, (attendance) => attendance.student)
  attendances: Attendance[];

  @CreateDateColumn()
  createdAt: Date;
}
