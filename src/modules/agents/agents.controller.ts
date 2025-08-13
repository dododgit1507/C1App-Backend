import { Controller, Post, Body } from '@nestjs/common';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { OrquestadorAgentesService } from './orquestador-agentes.service';

export class ProcessPromptCompleteDto {
  @IsString()
  @IsNotEmpty()
  areaNegocio: string;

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

  @IsOptional()
  modeloInfo?: any;
}

export class ProcessAgentDto {
  @IsString()
  @IsNotEmpty()
  especialidad: string;

  @IsString()
  @IsNotEmpty()
  modelo: string;

  @IsString()
  @IsNotEmpty()
  consulta: string;

  @IsOptional()
  modeloInfo?: any;
}

@Controller('agents')
export class AgentsController {
  constructor(private readonly orquestadorAgentes: OrquestadorAgentesService) {}

  @Post('process-complete')
  async processComplete(@Body() processPromptDto: ProcessPromptCompleteDto) {
    // Construir la consulta completa a partir de los datos del formulario
    const consulta = `Área de negocio: ${processPromptDto.areaNegocio}
Objetivo: ${processPromptDto.objetivo}
Reto específico: ${processPromptDto.reto}
Tono deseado: ${processPromptDto.tono}
Estructura preferida: ${processPromptDto.estructura}
Optimización: ${processPromptDto.optimizacion}
Idioma: ${processPromptDto.idioma}`;

    return await this.orquestadorAgentes.procesarSolicitud(
      processPromptDto.areaNegocio,
      processPromptDto.modelo,
      consulta,
      undefined, // onProgress no se usa en API REST
      processPromptDto.modeloInfo
    );
  }

  @Post('process-simple')
  async processSimple(@Body() processAgentDto: ProcessAgentDto) {
    return await this.orquestadorAgentes.procesarSolicitud(
      processAgentDto.especialidad,
      processAgentDto.modelo,
      processAgentDto.consulta,
      undefined, // onProgress no se usa en API REST
      processAgentDto.modeloInfo
    );
  }
}
