import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private readonly token: string | undefined;
  private readonly chatId: string | undefined;

  constructor(private readonly config: ConfigService) {
    this.token = this.config.get<string>('TELEGRAM_BOT_TOKEN');
    this.chatId = this.config.get<string>('TELEGRAM_CHAT_ID');

    if (!this.token || !this.chatId) {
      this.logger.warn(
        'TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan — Telegram xabarlari yuborilmaydi.',
      );
    }
  }

  /**
   * Xodimlar guruhiga matnli xabar yuboradi.
   * Token/chat ID sozlanmagan bo'lsa, jim o'tkazib yuboradi (server ishlashiga xalaqit bermaydi).
   */
  async sendMessage(text: string): Promise<void> {
    if (!this.token || !this.chatId) return;

    const url = `https://api.telegram.org/bot${this.token}/sendMessage`;

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: this.chatId,
          text,
          parse_mode: 'HTML',
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        this.logger.error(`Telegram xabar yuborilmadi: ${res.status} ${body}`);
      }
    } catch (err) {
      this.logger.error(`Telegram so'rovida xatolik: ${err}`);
    }
  }
}
