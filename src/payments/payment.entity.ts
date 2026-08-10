import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Student } from '../students/student.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, (student) => student.payments, {
    onDelete: 'CASCADE',
  })
  student: Student;

  @Column()
  direction: string; // Yo'nalish (Matematika...)

  @Column()
  teacherName: string;

  @Column({ type: 'date' })
  paymentDate: string;

  @CreateDateColumn()
  createdAt: Date;
}
