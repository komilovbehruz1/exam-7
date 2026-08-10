import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry } from './inquiry.entity';
import { CreateInquiryDto } from './dto/inquiry.dto';
import { TelegramService } from '../telegram/telegram.service';

@Injectable()
export class InquiriesService {
  constructor(
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
    private readonly telegramService: TelegramService,
  ) {}

  findAll() {
    return this.inquiryRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number) {
    const inquiry = await this.inquiryRepo.findOne({ where: { id } });
    if (!inquiry) throw new NotFoundException('Murojat topilmadi');
    return inquiry;
  }

  async create(dto: CreateInquiryDto) {
    const inquiry = this.inquiryRepo.create(dto);
    const saved = await this.inquiryRepo.save(inquiry);

    this.telegramService.sendMessage(
      `🆕 <b>Yangi murojaat</b>\n` +
        `👤 Ism: ${saved.studentName}\n` +
        `📞 Tel: ${saved.phone}\n` +
        `📝 Izoh: ${saved.note}`,
    );

    return saved;
  }

  async remove(id: number) {
    const inquiry = await this.findOne(id);
    await this.inquiryRepo.remove(inquiry);
    return { deleted: true, id };
  }
}
