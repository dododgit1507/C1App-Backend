import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PromptDocument = Prompt & Document;

@Schema({ timestamps: true })
export class Prompt {
  @Prop({ required: true })
  area: string;

  @Prop({ required: true })
  objetivo: string;

  @Prop({ required: true })
  reto: string;

  @Prop({ required: true })
  modelo: string;

  @Prop({ required: true })
  idioma: string;

  @Prop({ required: true })
  tono: string;

  @Prop({ required: true })
  estructura: string;

  @Prop({ required: true })
  optimizacion: string;

  @Prop({ required: true })
  promptFinal: string;

  @Prop()
  promptIngles?: string;

  @Prop({ 
    type: {
      tokensEspanol: Number,
      tokensIngles: Number,
      tokensAhorrados: Number,
      porcentajeAhorro: String,
    }
  })
  estadisticasTokens?: {
    tokensEspanol: number;
    tokensIngles: number;
    tokensAhorrados: number;
    porcentajeAhorro: string;
  };

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const PromptSchema = SchemaFactory.createForClass(Prompt);
