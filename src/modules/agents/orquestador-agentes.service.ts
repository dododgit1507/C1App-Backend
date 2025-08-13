import { Injectable } from '@nestjs/common';
import { AgentEstructuradorService } from './agent-estructurador.service';
import { AgentPrompteadorService } from './agent-prompteador.service';
import { AgentRevisorService } from './agent-revisor.service';
import { AgentImplementadorService } from './agent-implementador.service';

@Injectable()
export class OrquestadorAgentesService {
  constructor(
    private agentEstructurador: AgentEstructuradorService,
    private agentPrompteador: AgentPrompteadorService,
    private agentRevisor: AgentRevisorService,
    private agentImplementador: AgentImplementadorService
  ) {}

  async procesarSolicitud(
    especialidad: string, 
    modelo: string, 
    consulta: string, 
    onProgress?: (progress: any) => void,
    modeloInfo: any = null
  ) {
    console.log('🚀 =================================');
    console.log('🤖 INICIANDO PROCESAMIENTO CON 4 AGENTES IA');
    console.log('📋 Especialidad:', especialidad);
    console.log('🤖 Modelo:', modelo);
    console.log('❓ Consulta:', consulta);
    console.log('=================================');

    const resultados = {
      agente1: null,
      agente2: null,
      agente3: null,
      agente4: null
    };

    try {
      // ==================== AGENTE 1: ESTRUCTURADOR IA ====================
      onProgress?.({
        fase: 'agente1',
        mensaje: '🔧 Agente 1: Analizando estructura con IA...',
        estado: 'procesando'
      });

      console.log('\n🔧 =============== AGENTE 1: ESTRUCTURADOR IA ===============');
      console.log('🔍 Analizando estructura óptima para el modelo:', modelo);
      
      const estructuraAnalisis = await this.agentEstructurador.analizarEstructura(
        especialidad, 
        modelo, 
        consulta
      );

      resultados.agente1 = estructuraAnalisis;

      console.log('✅ RESPUESTA AGENTE 1:');
      console.log('📊 Estructura recomendada:', estructuraAnalisis.estructura_recomendada);
      console.log('🔑 Elementos clave:', estructuraAnalisis.elementos_clave);
      console.log('📈 Complejidad:', estructuraAnalisis.complejidad);

      onProgress?.({
        fase: 'agente1',
        mensaje: '✅ Agente 1: Análisis completado',
        estado: 'completado',
        resultado: estructuraAnalisis
      });

      // ==================== AGENTE 2: PROMPTEADOR IA ====================
      onProgress?.({
        fase: 'agente2',
        mensaje: '🛠️ Agente 2: Creando prompt optimizado...',
        estado: 'procesando'
      });

      console.log('\n🛠️ =============== AGENTE 2: PROMPTEADOR IA ===============');
      console.log('🎯 Creando prompt optimizado basado en análisis...');

      const promptCreado = await this.agentPrompteador.crearPrompt(
        especialidad,
        modelo,
        consulta,
        estructuraAnalisis
      );

      resultados.agente2 = promptCreado;

      console.log('✅ RESPUESTA AGENTE 2:');
      console.log('📝 Prompt optimizado creado');
      console.log('⭐ Efectividad estimada:', promptCreado.estimacion_efectividad);
      console.log('🔢 Tokens estimados:', promptCreado.tokens_estimados);

      onProgress?.({
        fase: 'agente2',
        mensaje: '✅ Agente 2: Prompt creado',
        estado: 'completado',
        resultado: promptCreado
      });

      // ==================== AGENTE 3: REVISOR IA ====================
      onProgress?.({
        fase: 'agente3',
        mensaje: '🔍 Agente 3: Revisando y optimizando...',
        estado: 'procesando'
      });

      console.log('\n🔍 =============== AGENTE 3: REVISOR IA ===============');
      console.log('🔎 Revisando y optimizando prompt...');

      const revision = await this.agentRevisor.revisarYOptimizar(
        especialidad,
        modelo,
        consulta,
        promptCreado.prompt_optimizado,
        estructuraAnalisis
      );

      resultados.agente3 = revision;

      console.log('✅ RESPUESTA AGENTE 3:');
      console.log('📊 Puntuación total:', revision.puntuacion_total);
      console.log('💡 Mejoras aplicadas:', revision.mejoras_aplicadas?.length || 0);

      onProgress?.({
        fase: 'agente3',
        mensaje: '✅ Agente 3: Revisión completada',
        estado: 'completado',
        resultado: revision
      });

      // ==================== AGENTE 4: IMPLEMENTADOR IA ====================
      onProgress?.({
        fase: 'agente4',
        mensaje: '🚀 Agente 4: Implementando versión final...',
        estado: 'procesando'
      });

      console.log('\n🚀 =============== AGENTE 4: IMPLEMENTADOR IA ===============');
      console.log('⚙️ Implementando mejoras finales...');

      const implementacion = await this.agentImplementador.implementarMejoras(
        revision.prompt_mejorado || promptCreado.prompt_optimizado,
        revision,
        especialidad,
        modelo
      );

      resultados.agente4 = implementacion;

      console.log('✅ RESPUESTA AGENTE 4:');
      console.log('🎯 Prompt final creado');
      console.log('⭐ Puntuación final:', implementacion.puntuacion_final);
      console.log('🔧 Mejoras implementadas:', implementacion.mejoras_implementadas?.length || 0);

      onProgress?.({
        fase: 'agente4',
        mensaje: '✅ Agente 4: Implementación completada',
        estado: 'completado',
        resultado: implementacion
      });

      // ==================== RESULTADO FINAL ====================
      const resultadoFinal = {
        exito: true,
        promptFinal: implementacion.prompt_final,
        analisisCompleto: {
          estructura: estructuraAnalisis,
          promptCreado: promptCreado,
          revision: revision,
          implementacion: implementacion
        },
        resumen: {
          especialidad,
          modelo,
          consultaOriginal: consulta,
          puntuacionFinal: implementacion.puntuacion_final,
          tokensEstimados: promptCreado.tokens_estimados,
          efectividadEstimada: promptCreado.estimacion_efectividad,
          mejorasAplicadas: implementacion.mejoras_implementadas?.length || 0
        },
        metadatos: {
          timestamp: new Date().toISOString(),
          version: '2.0',
          agentesUtilizados: 4
        }
      };

      console.log('\n🎉 =============== PROCESO COMPLETADO ===============');
      console.log('✅ 4 Agentes IA ejecutados exitosamente');
      console.log('📝 Prompt final generado');
      console.log('⭐ Puntuación final:', implementacion.puntuacion_final);
      console.log('==================================================');

      onProgress?.({
        fase: 'completado',
        mensaje: '🎉 Proceso completado exitosamente',
        estado: 'completado',
        resultado: resultadoFinal
      });

      return resultadoFinal;

    } catch (error) {
      console.error('❌ Error en el procesamiento:', error);
      
      onProgress?.({
        fase: 'error',
        mensaje: `❌ Error: ${error.message}`,
        estado: 'error',
        error: error.message
      });

      throw new Error(`Error en el orquestador de agentes: ${error.message}`);
    }
  }
}
