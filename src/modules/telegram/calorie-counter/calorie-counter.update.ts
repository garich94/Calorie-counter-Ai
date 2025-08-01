import { On, Start, Update } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { Logger } from '@nestjs/common';
import { Message } from 'telegraf/typings/core/types/typegram';
import { CalorieCounterService } from './calorie-counter.service';
import { FileDownloaderService } from './file-downloader.service';
import { START_MESSAGE } from './consts/prompts';

@Update()
export class CalorieCounterUpdate {
  private readonly logger = new Logger(this.constructor.name);

  constructor(
    private readonly calorieCounter: CalorieCounterService,
    private readonly fileDownloader: FileDownloaderService,
  ) {}

  @Start()
  async onStart(ctx: Context) {
    const welcomeMessage = START_MESSAGE;
    await ctx.replyWithHTML(welcomeMessage);
  }

  @On('photo')
  async onPhoto(ctx: Context) {
    const photoMessage = ctx.message as Message.PhotoMessage;
    const photo = photoMessage.photo.pop();

    const loadingMsg = await ctx.reply('🔍 Анализирую фото...', {
      reply_parameters: { message_id: photoMessage.message_id },
    });

    try {
      const imageBuffer = await this.fileDownloader.downloadPhoto(photo.file_id);
      const foods = await this.calorieCounter.analyzePhoto(imageBuffer);

      if (!foods || foods.length === 0) {
        await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '❌ Не удалось распознать еду.');
        return;
      }

      const responsesHtml = foods.map(food => this.calorieCounter.formatResponseToHtml(food));

      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, responsesHtml[0], { parse_mode: 'HTML' });

      for (const html of responsesHtml.slice(1)) {
        await ctx.reply(html, { parse_mode: 'HTML' });
      }
    } catch (error) {
      this.logger.error('Failed to process photo', error);
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, '😞 Ой, произошла ошибка. Попробуйте позже.').catch(()=>{});
    }
  }
}