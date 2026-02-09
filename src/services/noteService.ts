import { NoteRepository } from "../repositories/noteRepository";
import type { Note } from "../types";

export class NoteService {
  constructor(private repo: NoteRepository) {}
  async list(submoduleId: string): Promise<Note[]> {
    return this.repo.getAll(submoduleId);
  }
  async create(submoduleId: string, payload: Partial<Note>): Promise<Note> {
    return this.repo.create(submoduleId, payload);
  }
  async getOne(id: string): Promise<Note | null> {
    return this.repo.getById(id);
  }
  async update(id: string, payload: Partial<Note>): Promise<Note | null> {
    return this.repo.update(id, payload);
  }
  async delete(id: string): Promise<boolean> {
    return this.repo.delete(id);
  }
}

export default NoteService;
