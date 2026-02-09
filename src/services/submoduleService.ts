import { SubmoduleRepository } from "../repositories/submoduleRepository";
import type { Submodule } from "../types";

export class SubmoduleService {
  constructor(private repo: SubmoduleRepository) {}
  async list(moduleId: string): Promise<Submodule[]> {
    return this.repo.getAll(moduleId);
  }
  async create(moduleId: string, payload: Partial<Submodule>): Promise<Submodule> {
    return this.repo.create(moduleId, payload);
  }
  async getOne(id: string): Promise<Submodule | null> {
    return this.repo.getById(id);
  }
  async update(id: string, payload: Partial<Submodule>): Promise<Submodule | null> {
    return this.repo.update(id, payload);
  }
  async delete(id: string): Promise<boolean> {
    return this.repo.delete(id);
  }
}

export default SubmoduleService;
