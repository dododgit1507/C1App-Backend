import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AgentEstructuradorService } from './agent-estructurador.service';
import { AgentPrompteadorService } from './agent-prompteador.service';
import { AgentRevisorService } from './agent-revisor.service';
import { AgentImplementadorService } from './agent-implementador.service';
import { OrquestadorAgentesService } from './orquestador-agentes.service';
import { AgentsController } from './agents.controller';

@Module({
  imports: [ConfigModule],
  controllers: [AgentsController],
  providers: [
    AgentEstructuradorService,
    AgentPrompteadorService,
    AgentRevisorService,
    AgentImplementadorService,
    OrquestadorAgentesService,
  ],
  exports: [
    OrquestadorAgentesService,
    AgentEstructuradorService,
    AgentPrompteadorService,
    AgentRevisorService,
    AgentImplementadorService,
  ],
})
export class AgentsModule {}
