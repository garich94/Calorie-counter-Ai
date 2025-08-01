import { Injectable, Logger } from '@nestjs/common';
import { OpenWebUiConfig } from './openWebUi.config';
import { HttpService } from '@nestjs/axios';
import { AiCompletionResponse, ChatCompletionParams } from '../ai.dto';



@Injectable()
export class OpenWebUiService {
  private readonly logger = new Logger(this.constructor.name);

  constructor(
    private readonly config: OpenWebUiConfig,
    private readonly httpService: HttpService,
  ) {}

  async createChatCompletion(params: ChatCompletionParams): Promise<AiCompletionResponse> {
    const url = `${this.config.baseUrlOpenWebUi}/api/chat/completions`;
    this.logger.log(`Sending chat completion request to ${url} with model ${params.model}`);

    const requestConfig = {
      headers: {
        'Authorization': `Bearer ${this.config.webuiApiKey}`,
        'Content-Type': 'application/json',
      },
    };
    try {
      const response = await this.httpService.axiosRef.post<AiCompletionResponse>(url, params, requestConfig);
      return response.data;
    } catch (error) {
      this.logger.error('Error during chat completion', error.response?.data || error.message);
      throw new Error('Failed to get completion from OpenWebUI');
    }
  }
}