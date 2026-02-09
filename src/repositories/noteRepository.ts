import { query } from "../db";
import type { Note } from "../types";
import { generateId } from "../utils/id";

export class NoteRepository {
  async getAll(submoduleId: string): Promise<Note[]> {
    const res = await query("SELECT * FROM notes WHERE submodule_id = $1 ORDER BY created_at DESC", [submoduleId]);
    return res.rows as Note[];
  }

  async create(submoduleId: string, payload: Partial<Note>): Promise<Note> {
    const id = generateId();
    const now = new Date().toISOString();
    const n: Note = {
      id,
      submoduleId,
      content: payload.content ?? '',
      version: payload.version ?? 1,
      createdAt: now,
      updatedAt: now,
      isImportant: payload.isImportant ?? false,
    };
    await query(
      `INSERT INTO notes (id, submodule_id, content, version, created_at, updated_at, is_important)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [n.id, n.submoduleId, n.content, n.version, n.createdAt, n.updatedAt, n.isImportant]
    );
    return n;
  }

  async getById(id: string): Promise<Note | null> {
    const res = await query("SELECT * FROM notes WHERE id = $1", [id]);
    return (res.rows[0] as Note) ?? null;
  }

  async update(id: string, payload: Partial<Note>): Promise<Note | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (payload.content !== undefined) { updates.push(`content = $${idx++}`); values.push(payload.content); }
    if (payload.version !== undefined) { updates.push(`version = $${idx++}`); values.push(payload.version); }
    if (payload.isImportant !== undefined) { updates.push(`is_important = $${idx++}`); values.push(payload.isImportant); }
    if (updates.length === 0) return null;
    updates.push(`updated_at = NOW()`);
    const sql = `UPDATE notes SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`;
    values.push(id);
    const res = await query(sql, values);
    return (res.rows[0] as Note) ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const res = await query("DELETE FROM notes WHERE id = $1", [id]);
    return res.rowCount > 0;
  }
}

export default NoteRepository;
