import { BadGatewayException, Injectable } from '@nestjs/common';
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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  streamChat(messages: ModelMessage[]): any {
    try {
      return streamText({
        model: this.groq('llama-3.3-70b-versatile'),
        messages,
      });
    } catch (err) {
      throw new BadGatewayException(
        `OpenAI request failed: ${(err as Error).message}`,
      );
    }
  }
}
