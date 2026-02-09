import { ModuleRepository } from "../repositories/moduleRepository";
import type { Module } from "../types";

export class ModuleService {
  constructor(private repo: ModuleRepository) {}

  async list(userId: string): Promise<Module[]> {
    return this.repo.getAll(userId);
  }

  async create(payload: Partial<Module>): Promise<Module> {
    // Minimal validation could be added here
    return this.repo.create(payload);
  }

  async getOne(userId: string, id: string): Promise<Module | null> {
    return this.repo.getById(userId, id);
  }

  async update(id: string, payload: Partial<Module>): Promise<Module | null> {
    return this.repo.update(id, payload);
  }

  async delete(id: string): Promise<boolean> {
    return this.repo.delete(id);
  }
}

export default ModuleService;
