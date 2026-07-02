import { Body, Controller, Post, Res } from '@nestjs/common';
import { ServerResponse } from 'http';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './dto/chat-request.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async chat(@Body() dto: ChatRequestDto, @Res() res: ServerResponse) {
    const result = await this.chatService.streamChat(dto.messages);
    result.pipeUIMessageStreamToResponse(res);
  }
}
