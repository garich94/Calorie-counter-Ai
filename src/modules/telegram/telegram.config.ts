import { ConfigFragment } from '@common/config/config-fragment';
import { IsDefined, IsString } from 'class-validator';
import { UseEnv } from '@common/config/use-env.decorator';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TelegramConfig extends ConfigFragment {
  @IsDefined()
  @IsString()
  @UseEnv('TELEGRAM_BOT_TOKEN')
  public readonly botToken: string;
}
