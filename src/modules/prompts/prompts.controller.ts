import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { PromptsService, type CreatePromptDto } from './prompts.service';
import { IsString, IsOptional } from 'class-validator';

export class UpdatePromptDto {
  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsString()
  objetivo?: string;

  @IsOptional()
  @IsString()
  reto?: string;

  @IsOptional()
  @IsString()
  modelo?: string;

  @IsOptional()
  @IsString()
  idioma?: string;

  @IsOptional()
  @IsString()
  tono?: string;

  @IsOptional()
  @IsString()
  estructura?: string;

  @IsOptional()
  @IsString()
  optimizacion?: string;

  @IsOptional()
  @IsString()
  promptFinal?: string;

  @IsOptional()
  @IsString()
  promptIngles?: string;
}

@Controller('prompts')
export class PromptsController {
  constructor(private readonly promptsService: PromptsService) {}

  @Post()
  create(@Body() createPromptDto: CreatePromptDto) {
    return this.promptsService.create(createPromptDto);
  }

  @Get()
  findAll(@Query('area') area?: string) {
    if (area) {
      return this.promptsService.findByArea(area);
    }
    return this.promptsService.findAll();
  }

  @Get('stats')
  getStats() {
    return this.promptsService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.promptsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePromptDto: UpdatePromptDto) {
    return this.promptsService.update(id, updatePromptDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.promptsService.remove(id);
  }
}
