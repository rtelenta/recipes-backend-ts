import { Body, Controller, Post, Res } from '@nestjs/common';
import { ServerResponse } from 'http';
import { pipeUIMessageStreamToResponse, toUIMessageStream } from 'ai';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './dto/chat-request.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  chat(@Body() dto: ChatRequestDto, @Res() res: ServerResponse) {
    const result = this.chatService.streamChat(dto.messages);

    pipeUIMessageStreamToResponse({
      response: res,
      stream: toUIMessageStream({ stream: result.stream }),
    });
  }
}
