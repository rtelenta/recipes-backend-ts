import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createGroq } from '@ai-sdk/groq';
import { streamText, ModelMessage } from 'ai';

@Injectable()
export class ChatService {
  private readonly groq: ReturnType<typeof createGroq>;

  constructor(private readonly config: ConfigService) {
    this.groq = createGroq({
      apiKey: this.config.getOrThrow<string>('GROQ_API_KEY'),
    });
  }

  streamChat(messages: ModelMessage[]): ReturnType<typeof streamText> {
    return streamText({
      model: this.groq('llama-3.3-70b-versatile'),
      messages,
    });
  }
}
