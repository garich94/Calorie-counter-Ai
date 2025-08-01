import { Module } from '@nestjs/common';
import { AIFetcher } from './ai.fetcher';
import { OpenWebUiModule } from './openWebUi/openWebUi.module';

@Module({
  imports: [OpenWebUiModule],
  providers: [AIFetcher],
  exports: [AIFetcher]
})

export class AIModule {}