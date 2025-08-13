import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AgentPrompteadorService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async crearPrompt(especialidad: string, modelo: string, consulta: string, estructuraAnalisis: any) {
    const prompt = `Eres un MAESTRO CREADOR DE PROMPTS con expertise avanzado en optimización para todos los modelos de IA. Tu misión es crear prompts de calidad profesional que maximicen el rendimiento del modelo específico.

MISIÓN CRÍTICA: Crear el prompt MÁS EFECTIVO y OPTIMIZADO basado en el análisis profundo del Agente Estructurador.

DATOS DE ENTRADA COMPLETOS:
- ESPECIALIDAD: ${especialidad}
- MODELO OBJETIVO: ${modelo}
- CONSULTA ORIGINAL: "${consulta}"
- ESTRUCTURA RECOMENDADA: ${estructuraAnalisis.estructura_recomendada}
- ELEMENTOS CLAVE: ${estructuraAnalisis.elementos_clave?.join(', ')}
- COMPLEJIDAD: ${estructuraAnalisis.complejidad}
- FORMATO ÓPTIMO: ${estructuraAnalisis.formato_optimo}
- VENTANA CONTEXTO: ${estructuraAnalisis.ventana_contexto}
- FORTALEZAS MODELO: ${estructuraAnalisis.fortalezas_modelo?.join(', ')}
- LIMITACIONES MODELO: ${estructuraAnalisis.limitaciones_modelo?.join(', ')}

CONOCIMIENTO AVANZADO Y ESPECIALIZADO POR MODELO:

🤖 GPT-4 / GPT-4o (OpenAI):
- Tokens: 128k | Multimodal: texto, imagen, audio | Costo: Premium
- ESPECIALISTA EN: Coherencia excepcional, razonamiento lógico complejo, programación avanzada
- LIMITACIONES CRÍTICAS: Alto costo por token, velocidad moderada, tendencia a alucinar datos específicos
- FORMATO IDEAL: System/User messages claros + instrucciones step-by-step + ejemplos específicos

🧠 Claude 3 Opus (Anthropic):
- Tokens: 200k (ideal para análisis extensos) | Enfoque: Seguridad y ética
- ESPECIALISTA EN: Comprensión contextual superior, análisis de documentos largos, tareas complejas
- LIMITACIONES CRÍTICAS: Menos creativo que GPT, puede ser excesivamente conservador
- FORMATO IDEAL: XML tags estructurados + contexto narrativo + jerarquía clara

🦙 Llama 3 (Meta):
- Tokens: 8k (CRÍTICO: extremadamente limitado) | Enfoque: Eficiencia y personalización
- ESPECIALISTA EN: Razonamiento matemático, tareas específicas, personalización, costo-efectividad
- LIMITACIONES CRÍTICAS: Contexto muy pequeño, requiere instrucciones ultra-específicas
- FORMATO IDEAL: ### Instrucción: [ultra-específica] ### Contexto: [mínimo] ### Respuesta:

💎 Gemini 1.5 Pro (Google):
- Tokens: 1M (capacidad masiva) | Arquitectura: MoE | Multimodal: texto, imagen, audio, video
- ESPECIALISTA EN: Eficiencia extrema, análisis de datos masivos, respuestas rápidas
- LIMITACIONES CRÍTICAS: Puede ser superficial sin instrucciones de profundidad específicas
- FORMATO IDEAL: Markdown estructurado + contexto masivo + instrucciones de profundidad

🔬 DeepSeek:
- ESPECIALISTA EN: Razonamiento científico avanzado, análisis matemático preciso, precisión técnica
- LIMITACIONES CRÍTICAS: Menos creativo, enfoque muy literal, dificultad con abstracciones
- FORMATO IDEAL: Rol técnico + problema bien definido + metodología + datos concretos

INSTRUCCIONES ESPECÍFICAS:
1. Crea un prompt PROFESIONAL y OPTIMIZADO que aproveche las fortalezas del modelo ${modelo}
2. Incorpora TODOS los elementos clave identificados por el Agente Estructurador
3. Usa el formato óptimo recomendado para maximizar efectividad
4. Considera las limitaciones específicas del modelo para evitar problemas
5. Adapta el nivel de complejidad apropiado (${estructuraAnalisis.complejidad})
6. Incluye ejemplos si son necesarios según el análisis
7. Estructura el prompt para la especialidad ${especialidad}

RESPONDE en formato JSON con esta estructura:
{
  "prompt_optimizado": "El prompt final completamente optimizado, listo para usar",
  "explicacion_optimizacion": "Explicación detallada de por qué este prompt está optimizado para el modelo específico",
  "elementos_incluidos": ["Lista de elementos clave incorporados"],
  "tecnicas_utilizadas": ["Técnicas específicas aplicadas para este modelo"],
  "estimacion_efectividad": "Estimación de efectividad del 1-10",
  "tokens_estimados": "Estimación precisa de tokens del prompt creado",
  "recomendaciones_uso": ["Recomendaciones específicas para usar este prompt"],
  "advertencias": ["Advertencias o consideraciones importantes"],
  "variaciones_sugeridas": ["Variaciones alternativas del prompt para diferentes contextos"]
}

IMPORTANTE: El prompt debe ser PROFESIONAL, ESPECÍFICO y estar perfectamente optimizado para ${modelo} en el área de ${especialidad}.

Responde ÚNICAMENTE en formato JSON válido, SIN markdown, SIN backticks.`;

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Eres un maestro creador de prompts. Respondes únicamente en formato JSON válido."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      });

      const resultado = response.choices[0].message.content;
      
      if (!resultado) {
        throw new Error('No se recibió respuesta del modelo');
      }

      // Limpiar respuesta de markdown si está presente
      let jsonLimpio = resultado;
      if (resultado.includes('```json')) {
        jsonLimpio = resultado.replace(/```json\s*/, '').replace(/\s*```$/, '');
      } else if (resultado.includes('```')) {
        jsonLimpio = resultado.replace(/```\s*/, '').replace(/\s*```$/, '');
      }

      return JSON.parse(jsonLimpio);
    } catch (error) {
      console.error('Error en AgentPrompteador:', error);
      throw new Error('Error al crear el prompt optimizado');
    }
  }
}
