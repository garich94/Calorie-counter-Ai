import { IsArray, IsDefined, IsEnum, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export enum TypeMessage {
  TEXT = 'text',
  IMAGE_URL = 'image_url'
}

export enum TypeRole {
  SYSTEM = 'system',
  USER = 'user'
}

class AiUserMessageContent {
  @IsEnum(TypeMessage)
  type: TypeMessage;

  @IsString()
  @IsOptional()
  text?: string;

  @IsObject()
  @IsOptional()
  image_url?: {
    url: string;
  };
}

class AiMessage {
  @IsEnum(TypeRole)
  role: TypeRole;

  content: string | AiUserMessageContent[];
}

export class ChatCompletionParams {
  @IsString()
  model: string;

  @IsArray()
  @IsDefined()
  messages: AiMessage[];

  @IsNumber()
  @IsOptional()
  temperature?: number;

  @IsObject()
  @IsOptional()
  response_format?: { type: string };
}

export interface AiCompletionResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}