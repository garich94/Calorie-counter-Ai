import { Injectable, Logger } from '@nestjs/common';
import { AiCompletionResponse, ChatCompletionParams } from './ai.dto';
import { OpenWebUiService } from './openWebUi/openWebUi.service';


@Injectable()
export class AIFetcher {
  private readonly logger = new Logger(this.constructor.name);

  constructor(
    private readonly openWebUiService: OpenWebUiService
  ) {
  }

  async createOpenWebUiCompletion(params: ChatCompletionParams): Promise<AiCompletionResponse> {
    try {
      return await this.openWebUiService.createChatCompletion(params);
    } catch (e) {
      this.logger.error(`Failed to create OpenWebUI completion: ${e.message}`);
      throw e;
    }
  }
}