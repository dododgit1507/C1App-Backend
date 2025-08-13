import { Controller, Post, Body } from '@nestjs/common';
import { OpenaiService } from './openai.service';
import { IsString, IsNotEmpty } from 'class-validator';

export class InterpretVoiceDto {
  @IsString()
  @IsNotEmpty()
  audioText: string;
}

export class ProcessPromptDto {
  @IsString()
  @IsNotEmpty()
  area: string;

  @IsString()
  @IsNotEmpty()
  objetivo: string;

  @IsString()
  @IsNotEmpty()
  reto: string;

  @IsString()
  @IsNotEmpty()
  modelo: string;

  @IsString()
  @IsNotEmpty()
  idioma: string;

  @IsString()
  @IsNotEmpty()
  tono: string;

  @IsString()
  @IsNotEmpty()
  estructura: string;

  @IsString()
  @IsNotEmpty()
  optimizacion: string;
}

@Controller('openai')
export class OpenaiController {
  constructor(private readonly openaiService: OpenaiService) {}

  @Post('interpret-voice')
  async interpretVoice(@Body() interpretVoiceDto: InterpretVoiceDto) {
    return await this.openaiService.interpretVoiceInput(interpretVoiceDto.audioText);
  }

  @Post('process-prompt')
  async processPrompt(@Body() processPromptDto: ProcessPromptDto) {
    return await this.openaiService.processPrompt(processPromptDto);
  }
}
