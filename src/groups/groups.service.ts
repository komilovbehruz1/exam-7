import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Group } from './group.entity';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Group)
    private readonly groupRepo: Repository<Group>,
  ) {}

  async findAll(search?: string) {
    const qb = this.groupRepo
      .createQueryBuilder('group')
      .loadRelationCountAndMap('group.studentsCount', 'group.students')
      .orderBy('group.id', 'DESC');

    if (search) {
      qb.where('LOWER(group.direction) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });
    }
    return qb.getMany();
  }

  async findOne(id: number) {
    const group = await this.groupRepo.findOne({
      where: { id },
      relations: ['students'],
    });
    if (!group) throw new NotFoundException('Guruh topilmadi');
    return group;
  }

  async create(dto: CreateGroupDto, teacherPhotoUrl?: string) {
    const group = this.groupRepo.create({ ...dto, teacherPhotoUrl });
    return this.groupRepo.save(group);
  }

  async update(id: number, dto: UpdateGroupDto, teacherPhotoUrl?: string) {
    const group = await this.findOne(id);
    Object.assign(group, dto);
    if (teacherPhotoUrl) group.teacherPhotoUrl = teacherPhotoUrl;
    return this.groupRepo.save(group);
  }

  async remove(id: number) {
    const group = await this.findOne(id);
    await this.groupRepo.remove(group);
    return { deleted: true, id };
  }
}
