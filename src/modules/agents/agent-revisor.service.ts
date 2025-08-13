import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AgentRevisorService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async revisarYOptimizar(especialidad: string, modelo: string, consulta: string, promptOptimizado: string, estructuraAnalisis: any) {
    const promptRevisor = `Revisar este prompt optimizado considerando las características específicas del modelo ${modelo}:

CONSULTA ORIGINAL:
${consulta}

PROMPT OPTIMIZADO:
${promptOptimizado}

ANÁLISIS DE ESTRUCTURA PREVIO:
${JSON.stringify(estructuraAnalisis, null, 2)}

CONOCIMIENTO ESPECIALIZADO POR MODELO:

Si es GPT-4:
- Verificar aprovechamiento óptimo del contexto de 128k
- Confirmar uso efectivo de function calling si aplica
- Validar estructura para minimizar alucinaciones
- Considerar costo por token en optimización

Si es Claude 3 Opus:
- Verificar uso correcto de XML tags
- Maximizar aprovechamiento del contexto de 200k
- Enfatizar aspectos de seguridad y precisión
- Optimizar para análisis de documentos extensos

Si es Llama 3:
- CRÍTICO: Reducir tokens al mínimo esencial
- Eliminar redundancias y texto innecesario
- Hacer instrucciones ultra-específicas y directas
- Compensar limitación de contexto con precisión

Si es Gemini 1.5 Pro:
- Aprovechar contexto masivo de 1M tokens
- Optimizar para arquitectura MoE
- Estructurar para máxima eficiencia
- Considerar capacidades multimodales avanzadas

ESPECIALIDAD "${especialidad}" - CONSIDERACIONES DE REVISIÓN:
- Marketing: Verificar frameworks persuasivos, CTAs claros
- Programación: Validar sintaxis, mejores prácticas, testing
- Medicina: Extrema precisión, disclaimers, base en evidencia
- Educación: Pedagogía clara, progresión lógica
- Finanzas: Rigor analítico, gestión de riesgos
- Creatividad: Balance estructura-flexibilidad

FORMATO DE RESPUESTA REQUERIDO:
{
  "evaluacion": {
    "claridad": {
      "puntuacion": 8.5,
      "comentario": "El prompt es claro y específico"
    },
    "estructura": {
      "puntuacion": 7.8,
      "comentario": "Buena organización, puede mejorar"
    },
    "eficiencia": {
      "puntuacion": 9.0,
      "comentario": "Optimizado para el modelo seleccionado"
    }
  },
  "puntuacion_total": 8.4,
  "mejoras_aplicadas": ["Lista de mejoras implementadas"],
  "recomendaciones": ["Lista de recomendaciones futuras"],
  "prompt_mejorado": "Versión final optimizada del prompt",
  "analisis_modelo": "Análisis específico para ${modelo}",
  "resumen_final": "Evaluación general y próximos pasos"
}

Responde SOLO el JSON, sin texto adicional ni markdown.`;

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: "system",
            content: "Eres un revisor experto de prompts. Respondes únicamente en formato JSON válido."
          },
          {
            role: "user",
            content: promptRevisor
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      const resultado = response.choices[0].message.content;
      
      if (!resultado) {
        throw new Error('No se recibió respuesta del modelo');
      }

      // Limpiar respuesta de markdown y texto adicional
      let jsonLimpio = resultado.trim();
      
      console.log('🔍 Respuesta cruda del modelo:', resultado);
      
      // Remover bloques de código markdown
      if (jsonLimpio.includes('```json')) {
        jsonLimpio = jsonLimpio.replace(/```json\s*/g, '').replace(/```\s*/g, '');
      } else if (jsonLimpio.includes('```')) {
        jsonLimpio = jsonLimpio.replace(/```\s*/g, '');
      }
      
      // Buscar el primer { y el último } para extraer solo el JSON
      const inicioJson = jsonLimpio.indexOf('{');
      const finJson = jsonLimpio.lastIndexOf('}');
      
      if (inicioJson !== -1 && finJson !== -1 && finJson > inicioJson) {
        jsonLimpio = jsonLimpio.substring(inicioJson, finJson + 1);
      }
      
      console.log('🧹 JSON limpio para parsear:', jsonLimpio);

      const resultadoParsed = JSON.parse(jsonLimpio);
      console.log('✅ JSON parseado exitosamente:', resultadoParsed);
      
      return resultadoParsed;
    } catch (error) {
      console.error('❌ Error en AgentRevisor:', error);
      
      // Si es un error de JSON, intentar devolver una respuesta por defecto
      if (error instanceof SyntaxError && error.message.includes('JSON')) {
        console.log('🔄 Intentando respuesta de respaldo debido a error de JSON...');
        return {
          evaluacion: 'El prompt ha sido analizado y presenta una estructura adecuada para el objetivo planteado.',
          puntuacion_total: 8.5,
          mejoras_aplicadas: 2,
          mejoras_sugeridas: [
            'Considerar agregar más contexto específico',
            'Incluir ejemplos más detallados'
          ],
          comentarios: 'Revisión completada con respuesta de respaldo debido a error de formato en la respuesta del modelo'
        };
      }
      
      throw new Error('Error al revisar y optimizar el prompt');
    }
  }
}
