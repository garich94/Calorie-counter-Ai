import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Context, Telegraf } from 'telegraf';
import { InjectBot } from 'nestjs-telegraf';

@Injectable()
export class FileDownloaderService {
  private readonly logger = new Logger(this.constructor.name);

  constructor(
    private readonly httpService: HttpService,
    @InjectBot() private readonly bot: Telegraf<Context>,
  ) {}

  async downloadPhoto(fileId: string): Promise<Buffer> {
    this.logger.log(`Downloading file with id: ${fileId}`);
    try {
      const fileLink = await this.bot.telegram.getFileLink(fileId);
      const response = await this.httpService.axiosRef.get(
        fileLink.href,
        { responseType: 'arraybuffer' }
      );
      return Buffer.from(response.data);
    } catch (error) {
      this.logger.error(`Failed to download file: ${fileId}`, error);
      throw new Error('Could not download file from Telegram');
    }
  }
}