import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenaiService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async interpretVoiceInput(audioText: string) {
    try {
      const prompt = `
Eres un experto en análisis de ideas empresariales. Extraes información estructurada de descripciones de negocio y respondes únicamente en formato JSON válido.

Analiza la siguiente descripción de negocio y extrae:
1. "area": El área principal del negocio o industria
2. "objetivo": El objetivo o meta principal mencionada
3. "reto": El desafío o problema específico que enfrenta

Descripción: "${audioText}"

Responde únicamente con un JSON en este formato exacto:
{
  "area": "descripción del área de negocio",
  "objetivo": "objetivo principal",
  "reto": "reto específico"
}`;

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Eres un experto en análisis de ideas empresariales. Extraes información estructurada de descripciones de negocio y respondes únicamente en formato JSON válido.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.1,
        max_tokens: 300,
      });

      const resultado = response.choices[0].message.content;
      
      if (!resultado) {
        throw new Error('No se recibió respuesta de OpenAI');
      }
      
      // Limpiar respuesta de markdown si está presente
      let jsonLimpio = resultado;
      if (resultado.includes('```json')) {
        jsonLimpio = resultado.replace(/```json\s*/, '').replace(/\s*```$/, '');
      }

      return JSON.parse(jsonLimpio);
    } catch (error) {
      console.error('Error interpretando audio:', error);
      throw new Error('Error al interpretar el audio con GPT');
    }
  }

  async processPrompt(data: {
    area: string;
    objetivo: string;
    reto: string;
    modelo: string;
    idioma: string;
    tono: string;
    estructura: string;
    optimizacion: string;
  }) {
    try {
      // Aquí implementarías la lógica de los 4 agentes
      // Por ahora, retornamos un prompt básico
      const prompt = `
Como experto en ${data.area}, ayuda a ${data.objetivo} considerando el reto de ${data.reto}.
Utiliza un tono ${data.tono} y estructura ${data.estructura}.
Optimiza para ${data.optimizacion} usando el modelo ${data.modelo}.
Responde en ${data.idioma}.
      `;

      return {
        prompt: prompt.trim(),
        modelo: data.modelo,
        idioma: data.idioma,
      };
    } catch (error) {
      console.error('Error procesando prompt:', error);
      throw new Error('Error al procesar el prompt');
    }
  }
}
