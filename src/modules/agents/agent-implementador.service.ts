import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AgentImplementadorService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async implementarMejoras(promptBase: string, recomendaciones: any, especialidad: string, modeloSeleccionado: string) {
    const promptSistema = this.construirPromptSistema(especialidad, modeloSeleccionado);
    const promptUsuario = this.construirPromptUsuario(promptBase, recomendaciones);

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: promptSistema },
          { role: "user", content: promptUsuario }
        ],
        temperature: 0.7,
        max_tokens: 3000
      });

      const contenido = response.choices[0].message.content;
      
      if (!contenido) {
        throw new Error('No se recibió respuesta del modelo');
      }
      
      return this.procesarRespuesta(contenido);
    } catch (error) {
      console.error('Error en Agente Implementador:', error);
      throw new Error(`Error del Agente Implementador: ${error.message}`);
    }
  }

  private construirPromptSistema(especialidad: string, modelo: string): string {
    const conocimientoModelos = {
      'gpt-4': {
        fortalezas: ['razonamiento lógico', 'instrucciones paso a paso', 'análisis complejo', 'estructuración clara'],
        optimizaciones: ['usar numeración clara', 'dividir en pasos lógicos', 'proporcionar contexto detallado', 'especificar formato de salida'],
        estilo: 'estructurado y metodológico'
      },
      'claude-3-opus': {
        fortalezas: ['creatividad', 'comunicación persuasiva', 'narrativa', 'análisis ético'],
        optimizaciones: ['usar lenguaje narrativo', 'incluir ejemplos creativos', 'fomentar exploración', 'considerar múltiples perspectivas'],
        estilo: 'creativo y conversacional'
      },
      'gemini-1.5-pro': {
        fortalezas: ['información actual', 'respuestas concisas', 'multimodalidad', 'eficiencia'],
        optimizaciones: ['ser directo y específico', 'aprovechar datos actuales', 'usar formato markdown', 'maximizar eficiencia'],
        estilo: 'directo y eficiente'
      },
      'llama-3': {
        fortalezas: ['razonamiento matemático', 'respuestas específicas', 'personalización'],
        optimizaciones: ['ser ultra-específico', 'eliminar redundancias', 'usar formato ### claro', 'minimizar tokens'],
        estilo: 'conciso y directo'
      }
    };

    const modeloInfo = conocimientoModelos[modelo] || conocimientoModelos['gpt-4'];

    return `Eres el AGENTE IMPLEMENTADOR EXPERTO, especialista en crear la versión FINAL y OPTIMIZADA de prompts.

ESPECIALIDAD: ${especialidad}
MODELO OBJETIVO: ${modelo}

CONOCIMIENTO DEL MODELO ${modelo}:
- Fortalezas: ${modeloInfo.fortalezas.join(', ')}
- Optimizaciones clave: ${modeloInfo.optimizaciones.join(', ')}
- Estilo preferido: ${modeloInfo.estilo}

Tu misión es tomar el prompt base y las recomendaciones de mejora para crear la versión DEFINITIVA que maximice el rendimiento del modelo específico.

OBJETIVOS:
1. Implementar TODAS las mejoras recomendadas
2. Optimizar específicamente para ${modelo}
3. Mantener la esencia de la consulta original
4. Crear un prompt que sea INMEDIATAMENTE UTILIZABLE
5. Asegurar máxima efectividad para ${especialidad}

Responde ÚNICAMENTE en formato JSON válido con esta estructura:
{
  "prompt_final": "El prompt completamente optimizado y listo para usar",
  "mejoras_implementadas": ["Lista específica de mejoras aplicadas"],
  "optimizaciones_modelo": ["Optimizaciones específicas para el modelo"],
  "puntuacion_final": "Puntuación estimada de efectividad (1-10)",
  "instrucciones_uso": ["Instrucciones específicas para usar este prompt"],
  "consideraciones_especiales": ["Consideraciones importantes para el usuario"],
  "version": "final"
}`;
  }

  private construirPromptUsuario(promptBase: string, recomendaciones: any): string {
    return `PROMPT BASE A OPTIMIZAR:
${promptBase}

RECOMENDACIONES DE MEJORA:
${JSON.stringify(recomendaciones, null, 2)}

INSTRUCCIONES:
1. Implementa TODAS las mejoras sugeridas en las recomendaciones
2. Optimiza el prompt para máxima efectividad
3. Mantén la claridad y especificidad
4. Asegúrate de que sea inmediatamente utilizable
5. Aplica las mejores prácticas del modelo específico

Crea la versión FINAL y OPTIMIZADA del prompt.`;
  }

  private procesarRespuesta(contenido: string): any {
    try {
      // Limpiar respuesta de markdown si está presente
      let jsonLimpio = contenido.trim();
      if (jsonLimpio.includes('```json')) {
        jsonLimpio = jsonLimpio.replace(/```json\s*/g, '').replace(/```\s*/g, '');
      } else if (jsonLimpio.includes('```')) {
        jsonLimpio = jsonLimpio.replace(/```\s*/g, '').replace(/```\s*/g, '');
      }

      return JSON.parse(jsonLimpio);
    } catch (error) {
      console.error('Error procesando respuesta del Agente Implementador:', error);
      throw new Error('Error al procesar la respuesta del agente implementador');
    }
  }
}
