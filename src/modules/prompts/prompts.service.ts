import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Prompt, PromptDocument } from './schemas/prompt.schema';

export interface CreatePromptDto {
  area: string;
  objetivo: string;
  reto: string;
  modelo: string;
  idioma: string;
  tono: string;
  estructura: string;
  optimizacion: string;
  promptFinal: string;
  promptIngles?: string;
  estadisticasTokens?: {
    tokensEspanol: number;
    tokensIngles: number;
    tokensAhorrados: number;
    porcentajeAhorro: string;
  };
}

@Injectable()
export class PromptsService {
  constructor(
    @InjectModel(Prompt.name) private promptModel: Model<PromptDocument>,
  ) {}

  async create(createPromptDto: CreatePromptDto): Promise<Prompt> {
    const createdPrompt = new this.promptModel(createPromptDto);
    return createdPrompt.save();
  }

  async findAll(): Promise<Prompt[]> {
    return this.promptModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Prompt | null> {
    return this.promptModel.findById(id).exec();
  }

  async update(id: string, updatePromptDto: Partial<CreatePromptDto>): Promise<Prompt | null> {
    return this.promptModel.findByIdAndUpdate(id, updatePromptDto, { new: true }).exec();
  }

  async remove(id: string): Promise<Prompt | null> {
    return this.promptModel.findByIdAndDelete(id).exec();
  }

  async findByArea(area: string): Promise<Prompt[]> {
    return this.promptModel.find({ area: { $regex: area, $options: 'i' } }).sort({ createdAt: -1 }).exec();
  }

  async getStats() {
    const total = await this.promptModel.countDocuments();
    const byModel = await this.promptModel.aggregate([
      { $group: { _id: '$modelo', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const byArea = await this.promptModel.aggregate([
      { $group: { _id: '$area', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    return {
      total,
      byModel,
      byArea,
    };
  }
}
