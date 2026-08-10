import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Student } from '../students/student.entity';
import { Group } from '../groups/group.entity';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Group, { onDelete: 'CASCADE' })
  group: Group;

  @ManyToOne(() => Student, (student) => student.attendances, {
    onDelete: 'CASCADE',
  })
  student: Student;

  @Column({ type: 'date' })
  date: string;

  @Column({ default: true })
  present: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
