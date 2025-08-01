import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { OpenWebUiConfig } from './openWebUi.config';
import { OpenWebUiService } from './openWebUi.service';

@Module({
  imports: [HttpModule.register({})],
  providers: [OpenWebUiConfig, OpenWebUiService],
  exports: [OpenWebUiService]
})

export class OpenWebUiModule {}