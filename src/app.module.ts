import { Module } from '@nestjs/common';
import { AIModule } from './modules/Ai/ai.module';
import { TelegramModule } from './modules/telegram/teleram.installer.module';

@Module({
  imports: [TelegramModule,
    AIModule],
})
export class AppModule {}
