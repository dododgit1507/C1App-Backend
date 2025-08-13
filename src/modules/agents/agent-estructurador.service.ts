import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AgentEstructuradorService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY'),
    });
  }

  async analizarEstructura(especialidad: string, modelo: string, consulta: string) {
    const prompt = `Eres un EXPERTO ANALISTA DE ESTRUCTURAS DE PROMPTS con conocimiento profundo y actualizado de todos los modelos de IA y sus características específicas, limitaciones y fortalezas.

MISIÓN CRÍTICA: Analizar exhaustivamente la consulta del usuario y diseñar la estructura de prompt más efectiva y optimizada para el modelo de IA seleccionado.

DATOS DE ENTRADA:
ESPECIALIDAD: ${especialidad}
MODELO OBJETIVO: ${modelo}
CONSULTA DEL USUARIO: "${consulta}"

CONOCIMIENTO AVANZADO Y ACTUALIZADO DE MODELOS IA:

🤖 GPT-4 / GPT-4o (OpenAI):
- Ventana de contexto: 128k tokens
- Arquitectura: Transformer multimodal avanzado (texto, imagen, audio)
- Fortalezas ÚNICAS: Razonamiento lógico superior, coherencia excepcional, programación avanzada, seguimiento de instrucciones complejas multinivel
- Limitaciones CRÍTICAS: Alto costo por token ($0.03-0.06/1k), velocidad moderada, tendencia a "alucinar" datos específicos
- Estructura ÓPTIMA: System/User messages claros + instrucciones paso a paso numeradas + ejemplos específicos + validaciones
- Formato PREFERIDO: Rol definido + Contexto detallado + Tarea específica + Ejemplos concretos + Formato de salida + Restricciones

🧠 Claude 3 Opus (Anthropic):
- Ventana de contexto: 200k tokens (ideal para análisis extensos y documentos largos)
- Fortalezas ÚNICAS: Comprensión contextual excepcional, tareas complejas multipasos, respuestas éticas y seguras, análisis profundo
- Limitaciones CRÍTICAS: Menos creativo que GPT, API más compleja, puede ser excesivamente conservador
- Estructura ÓPTIMA: XML tags estructurados + jerarquía clara + contexto narrativo extenso
- Formato PREFERIDO: <rol></rol> + <contexto></contexto> + <tarea></tarea> + <ejemplos></ejemplos> + <formato></formato>

🦙 Llama 3 (Meta):
- Ventana de contexto: 8k tokens (CRÍTICO: extremadamente limitada)
- Fortalezas ÚNICAS: Código abierto, personalizable, buen razonamiento matemático, costo-efectivo
- Limitaciones CRÍTICAS: Contexto muy pequeño, rendimiento variable, requiere instrucciones ultra-específicas
- Estructura ÓPTIMA: Formato ultra-conciso, eliminación de redundancias, instrucciones directas
- Formato PREFERIDO: ### Instrucción: [directa] ### Contexto: [mínimo] ### Tarea: [específica] ### Respuesta:

💎 Gemini 1.5 Pro (Google):
- Ventana de contexto: 1 MILLÓN de tokens (capacidad masiva sin precedentes)
- Arquitectura: Mixture-of-Experts (MoE) multimodal extremo (texto, imagen, audio, video, documentos)
- Fortalezas ÚNICAS: Extremadamente eficiente, velocidad superior, análisis de archivos enormes, datos actualizados
- Limitaciones CRÍTICAS: Puede ser superficial sin instrucciones de profundidad específicas
- Estructura ÓPTIMA: Markdown estructurado + aprovechamiento de contexto masivo + instrucciones de profundidad
- Formato PREFERIDO: Conversacional + markdown + contexto extenso + ejemplos múltiples

🔬 DeepSeek:
- Fortalezas ÚNICAS: Razonamiento científico avanzado, análisis matemático preciso, precisión técnica extrema
- Limitaciones CRÍTICAS: Menos creativo, enfoque muy literal, dificultad con tareas abstractas
- Estructura ÓPTIMA: Lenguaje técnico claro + datos concretos + metodología paso a paso + validación numérica
- Formato PREFERIDO: Rol técnico + problema bien definido + metodología + datos + ejemplos numéricos

ANÁLISIS EXHAUSTIVO REQUERIDO:
Basándote en la especialidad "${especialidad}" y el modelo "${modelo}", debes realizar un análisis profundo y determinar:

1. ESTRUCTURA IDEAL ESPECÍFICA para maximizar el rendimiento del modelo elegido
2. ELEMENTOS CRÍTICOS que debe contener obligatoriamente el prompt
3. NIVEL DE COMPLEJIDAD apropiado para la tarea y modelo
4. NECESIDAD DE EJEMPLOS y tipo de contexto especializado requerido
5. FORMATO ÓPTIMO de salida considerando las capacidades del modelo
6. CONSIDERACIONES ESPECÍFICAS del modelo (tokens, velocidad, costo, limitaciones)
7. ESTRATEGIAS AVANZADAS para evitar limitaciones conocidas del modelo
8. OPTIMIZACIONES ESPECÍFICAS para la especialidad "${especialidad}"
9. TÉCNICAS DE MEJORA DE PERFORMANCE específicas del modelo
10. PREDICCIÓN DE CALIDAD Y EFECTIVIDAD del prompt resultante

RESPONDE en formato JSON con esta estructura COMPLETA y DETALLADA:
{
  "estructura_recomendada": "Descripción exhaustiva de la estructura ideal para maximizar el rendimiento del modelo ${modelo} en la especialidad ${especialidad}",
  "elementos_clave": ["Elementos críticos específicos que debe contener el prompt"],
  "complejidad": "baja|media|alta",
  "necesita_ejemplos": true/false,
  "tipo_ejemplos": "Descripción del tipo de ejemplos más efectivos para este modelo",
  "necesita_contexto_especializado": true/false,
  "contexto_especializado": "Detalles del contexto especializado requerido",
  "formato_optimo": "Descripción detallada del formato de salida más efectivo para este modelo",
  "ventana_contexto": "Análisis específico de limitaciones/ventajas de tokens para este modelo",
  "fortalezas_modelo": ["Fortalezas específicas del modelo a aprovechar"],
  "limitaciones_modelo": ["Limitaciones críticas del modelo a evitar"],
  "consideraciones_especiales": ["Consideraciones únicas para este modelo"],
  "mejores_practicas": ["Mejores prácticas específicas para este modelo"],
  "estrategias_optimizacion": ["Estrategias avanzadas de optimización"],
  "metricas_calidad": "Predicción de efectividad y calidad esperada (1-10)",
  "riesgos_potenciales": ["Riesgos específicos del modelo a mitigar"],
  "analisis_profundo": "Explicación técnica detallada del por qué de estas recomendaciones basada en la arquitectura y características específicas del modelo ${modelo}"
}

IMPORTANTE: Sé específico, técnico y detallado. Aprovecha al máximo tu conocimiento sobre el modelo "${modelo}" y la especialidad "${especialidad}".

Responde ÚNICAMENTE en formato JSON válido, SIN markdown, SIN backticks. Solo el objeto JSON puro.`;

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Eres un experto analista de estructuras de prompts. Respondes únicamente en formato JSON válido."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 2500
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
      console.error('❌ Error en AgentEstructurador:', error);
      
      // Si es un error de JSON, intentar devolver una respuesta por defecto
      if (error instanceof SyntaxError && error.message.includes('JSON')) {
        console.log('🔄 Intentando respuesta de respaldo debido a error de JSON...');
        return {
          estructura_recomendada: 'Estructura básica recomendada para el objetivo planteado',
          elementos_clave: [
            'Definición clara del rol',
            'Contexto específico del dominio',
            'Instrucciones paso a paso',
            'Formato de respuesta estructurado'
          ],
          complejidad: 'media',
          analisis: 'Análisis completado con respuesta de respaldo debido a error de formato'
        };
      }
      
      throw new Error('Error al analizar la estructura del prompt');
    }
  }
}
