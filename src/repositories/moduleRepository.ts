import { query } from "../db";
import type { Module } from "../types";
import { generateId } from "../utils/id";

export class ModuleRepository {
  async getAll(userId: string): Promise<Module[]> {
    const res = await query("SELECT * FROM modules WHERE user_id = $1 ORDER BY \"order\" ASC", [userId]);
    return res.rows as Module[];
  }

  async create(payload: Partial<Module>): Promise<Module> {
    const id = generateId();
    const now = new Date().toISOString();
    const m: Module = {
      id,
      userId: (payload.userId ?? 'default'),
      title: payload.title ?? 'Untitled',
      description: payload.description,
      icon: payload.icon,
      color: payload.color ?? '#64748B',
      order: payload.order ?? 0,
      targetDate: payload.targetDate,
      createdAt: now,
      updatedAt: now,
      totalSubmodules: 0,
      completedSubmodules: 0,
    };
    await query(
      `INSERT INTO modules (id, user_id, title, description, icon, color, "order", target_date, created_at, updated_at, total_submodules, completed_submodules)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [m.id, m.userId, m.title, m.description, m.icon, m.color, m.order, m.targetDate, now, now, 0, 0]
    );
    return m;
  }

  async getById(userId: string, id: string): Promise<Module | null> {
    const res = await query("SELECT * FROM modules WHERE id = $1 AND user_id = $2", [id, userId]);
    return (res.rows[0] as Module) ?? null;
  }

  async update(id: string, payload: Partial<Module>): Promise<Module | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let idx = 1;
    if (payload.title !== undefined) { updates.push(`title = $${idx++}`); values.push(payload.title); }
    if (payload.description !== undefined) { updates.push(`description = $${idx++}`); values.push(payload.description); }
    if (payload.icon !== undefined) { updates.push(`icon = $${idx++}`); values.push(payload.icon); }
    if (payload.color !== undefined) { updates.push(`color = $${idx++}`); values.push(payload.color); }
    if (payload.order !== undefined) { updates.push(`"order" = $${idx++}`); values.push(payload.order); }
    if (payload.targetDate !== undefined) { updates.push(`target_date = $${idx++}`); values.push(payload.targetDate); }
    if (updates.length === 0) return null;
    updates.push(`updated_at = NOW()`);
    const sql = `UPDATE modules SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`;
    values.push(id);
    const res = await query(sql, values);
    return (res.rows[0] as Module) ?? null;
  }

  async delete(id: string): Promise<boolean> {
    const res = await query("DELETE FROM modules WHERE id = $1", [id]);
    return res.rowCount > 0;
  }
}

export default ModuleRepository;
