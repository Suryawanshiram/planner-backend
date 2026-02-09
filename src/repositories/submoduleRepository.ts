import { query } from "../db";
import type { Submodule } from "../types";
import { generateId } from "../utils/id";

export class SubmoduleRepository {
  async getAll(moduleId: string): Promise<Submodule[]> {
    const res = await query("SELECT * FROM submodules WHERE module_id = $1 ORDER BY \"order\" ASC", [moduleId]);
    return res.rows as Submodule[];
  }

  async create(moduleId: string, payload: Partial<Submodule>): Promise<Submodule> {
    const id = generateId();
    const now = new Date().toISOString();
    const s: Submodule = {
      id,
      moduleId,
      title: payload.title ?? 'Untitled Submodule',
      description: payload.description,
      status: (payload.status ?? 'not_started') as Submodule['status'],
      lastStudied: payload.lastStudied,
      revisionCount: payload.revisionCount ?? 0,
      nextRevision: payload.nextRevision,
      order: payload.order ?? 0,
      createdAt: now,
      updatedAt: now,
      completedAt: payload.completedAt,
    };
    await query(
      `INSERT INTO submodules (id, module_id, title, description, status, last_studied, revision_count, next_revision, "order", created_at, updated_at, completed_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [s.id, s.moduleId, s.title, s.description, s.status, s.lastStudied, s.revisionCount, s.nextRevision, s.order, now, now, s.completedAt]
    );
    return s;
}

  async getById(id: string): Promise<Submodule | null> {
    const res = await query("SELECT * FROM submodules WHERE id = $1", [id]);
    return (res.rows[0] as Submodule) ?? null;
  }

  async update(id: string, payload: Partial<Submodule>): Promise<Submodule | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (payload.title !== undefined) { updates.push(`title = $${idx++}`); values.push(payload.title); }
    if (payload.description !== undefined) { updates.push(`description = $${idx++}`); values.push(payload.description); }
    if (payload.status !== undefined) { updates.push(`status = $${idx++}`); values.push(payload.status); }
    if (payload.lastStudied !== undefined) { updates.push(`last_studied = $${idx++}`); values.push(payload.lastStudied); }
    if (payload.revisionCount !== undefined) { updates.push(`revision_count = $${idx++}`); values.push(payload.revisionCount); }
    if (payload.nextRevision !== undefined) { updates.push(`next_revision = $${idx++}`); values.push(payload.nextRevision); }
    if (payload.order !== undefined) { updates.push(`"order" = $${idx++}`); values.push(payload.order); }
    if (updates.length === 0) return null;
    updates.push(`updated_at = NOW()`);
    const sql = `UPDATE submodules SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`;
    values.push(id);
    const res = await query(sql, values);
    return (res.rows[0] as Submodule) ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const res = await query("DELETE FROM submodules WHERE id = $1", [id]);
    return res.rowCount > 0;
  }
}

export default SubmoduleRepository;
