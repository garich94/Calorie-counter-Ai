import { Injectable, Logger } from '@nestjs/common';
import { FoodDto, ParsedFoodsResponse } from './dto/food.dto';
import * as Prompts from './consts/prompts';
import { AIFetcher } from '../../Ai/ai.fetcher';
import { ChatCompletionParams, TypeMessage, TypeRole } from '../../Ai/ai.dto';

@Injectable()
export class CalorieCounterService {
  private readonly logger = new Logger(this.constructor.name);

  constructor(private readonly aiFetcher: AIFetcher) {}

  async analyzePhoto(imageBuffer: Buffer): Promise<FoodDto[]> {
    const base64Image = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

    const params: ChatCompletionParams = {
      model: Prompts.AI_MODEL,
      temperature: Prompts.AI_TEMPERATURE,
      messages: [
        {
          role: TypeRole.SYSTEM,
          content: Prompts.SYSTEM_PROMPT,
        },
        {
          role: TypeRole.USER,
          content: [
            {
              type: TypeMessage.TEXT,
              text: Prompts.USER_PROMPT,
            },
            {
              type: TypeMessage.IMAGE_URL,
              image_url: { url: base64Image },
            },
          ],
        },
      ],
    };

    const response = await this.aiFetcher.createOpenWebUiCompletion(params);
    const content = response.choices?.[0]?.message?.content || '';

    return this.parseResponse(content);
  }

  private parseResponse(text: string): FoodDto[] {
    try {
      const cleanedText = text.trim().replace(/^```json|```$/g, '');
      const parsed: ParsedFoodsResponse = JSON.parse(cleanedText);
      return parsed.result || [];
    } catch (error) {
      this.logger.error('Failed to parse AI response JSON', {
        message: error.message,
        response: text,
      });
      return [];
    }
  }

  formatResponseToHtml(data: FoodDto): string {
    const escape = (text: string) => text.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
    return `
<b>🍽 Блюдо:</b> ${escape(data.description)}

<b>🔥 Калории:</b> ${data.calories} ккал  
<b>🥚 Белки:</b> ${data.protein} г  
<b>🥑 Жиры:</b> ${data.fat} г  
<b>🍞 Углеводы:</b> ${data.carbs} г
<b>⚖️ ~Вес:</b> ${data.weight} г`.trim();
  }
}