import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Student } from '../students/student.entity';

@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  direction: string; // Guruh yo'nalishi (Matematika, Ona tili...)

  @Column()
  days: string; // Dars kunlari (DU-CHOR-JUMA)

  @Column()
  time: string; // Dars vaqti (14:00-16:00)

  @Column()
  teacherName: string;

  @Column()
  teacherPhone: string;

  @Column({ nullable: true })
  teacherPhotoUrl: string;

  @OneToMany(() => Student, (student) => student.group)
  students: Student[];

  @CreateDateColumn()
  createdAt: Date;
}
