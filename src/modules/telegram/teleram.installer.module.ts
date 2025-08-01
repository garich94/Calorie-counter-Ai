import { Module } from '@nestjs/common';
import { TelegrafModule } from 'nestjs-telegraf';
import { TelegramConfigModule } from './telegram-config.module'; // 1. Импортируем новый модуль
import { TelegramConfig } from './telegram.config';
import { CalorieCounterModule } from './calorie-counter/calorie-counter.module';

@Module({
  imports: [
    TelegramConfigModule,
    CalorieCounterModule,

    TelegrafModule.forRootAsync({
      imports: [TelegramConfigModule],

      useFactory: (config: TelegramConfig) => ({
        token: config.botToken,
        include: [CalorieCounterModule],
      }),
      inject: [TelegramConfig],
    }),
  ],
})
export class TelegramModule {}