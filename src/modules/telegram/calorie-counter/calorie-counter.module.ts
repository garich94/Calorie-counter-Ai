import { FileDownloaderService } from './file-downloader.service';
import { AIModule } from '../../Ai/ai.module';
import { Module } from '@nestjs/common';
import { CalorieCounterService } from './calorie-counter.service';
import { HttpModule } from '@nestjs/axios';
import { CalorieCounterUpdate } from './calorie-counter.update';

@Module({
  imports: [AIModule, HttpModule.register({})],
  providers: [
    CalorieCounterService,
    CalorieCounterUpdate,
    FileDownloaderService
  ],
  exports: [CalorieCounterUpdate]
})
export class CalorieCounterModule {}