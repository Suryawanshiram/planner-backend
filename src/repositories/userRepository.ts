import { query } from "../db";
import type { User } from "../types";
import { generateId } from "../utils/id";

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const res = await query("SELECT id, email, password_hash AS passwordHash, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE email = $1", [email]);
    const row: any = res.rows[0];
    if (!row) return null;
    return { id: row.id, email: row.email, passwordHash: row.passwordHash, createdAt: row.createdAt, updatedAt: row.updatedAt } as any;
  }

  async findById(id: string): Promise<User | null> {
    const res = await query("SELECT id, email, password_hash AS passwordHash, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE id = $1", [id]);
    const row: any = res.rows[0];
    if (!row) return null;
    return { id: row.id, email: row.email, passwordHash: row.passwordHash, createdAt: row.createdAt, updatedAt: row.updatedAt } as any;
  }

  async create(user: User): Promise<User> {
    const now = new Date().toISOString();
    const id = user.id ?? generateId();
    await query("INSERT INTO users (id, email, password_hash, created_at, updated_at) VALUES ($1, $2, $3, $4, $5)", [id, user.email, user.passwordHash, now, now]);
    return { id, email: user.email, passwordHash: user.passwordHash, createdAt: now, updatedAt: now } as any;
  }
}

export default UserRepository;
