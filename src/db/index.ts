import { Pool } from 'pg';
import dotenv from 'dotenv';
import { Module, Submodule, Note } from '../types';
import { generateId } from '../utils/id';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'interview_planner',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  max: 20,
});

export const query = (text: string, params?: any[]) => pool.query(text, params ?? []);

export const ensureTables = async () => {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS modules (
        id UUID PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        color TEXT,
        "order" INT,
        target_date DATE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        total_submodules INT DEFAULT 0,
        completed_submodules INT DEFAULT 0
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS submodules (
        id UUID PRIMARY KEY,
        module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT CHECK (status IN ('not_started','in_progress','completed')) NOT NULL,
        last_studied TIMESTAMP,
        revision_count INT DEFAULT 0,
        next_revision TIMESTAMP,
        "order" INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        completed_at TIMESTAMP
      )
    `);
    await client.query(`
      CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY,
        submodule_id UUID REFERENCES submodules(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        version INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        is_important BOOLEAN DEFAULT FALSE
      )
    `);
  } finally {
    client.release();
  }
};

export { pool as dbPool };
export default pool;
