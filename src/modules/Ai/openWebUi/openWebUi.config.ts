import { ConfigFragment } from '@common/config/config-fragment';
import { UseEnv } from '@common/config/use-env.decorator';
import { IsDefined, IsString } from 'class-validator';

export class OpenWebUiConfig extends ConfigFragment {
  @IsDefined()
  @IsString()
  @UseEnv('OPENWEBUI_API_KEY')
  public readonly webuiApiKey: string;


  @IsDefined()
  @IsString()
  @UseEnv('OPENWEBUI_API_URL')
  public readonly baseUrlOpenWebUi: string;
}