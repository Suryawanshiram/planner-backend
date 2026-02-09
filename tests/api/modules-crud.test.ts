import request from 'supertest';
import { describe, it, expect, vi } from 'vitest';
import { app } from '../../src/server';

vi.mock('../../src/services/moduleService', () => {
  return {
    ModuleService: class {
      list = async () => [
        { id: 'm1', userId: 'default', title: 'Frontend', color: '#4F46E5', totalSubmodules: 3, completedSubmodules: 1 }
      ];
      getOne = async (userId: string, id: string) => ({ id, userId, title: 'Frontend', color: '#4F46E5' });
      create = async (payload: any) => ({ id: 'm2', userId: payload.userId ?? 'default', title: payload.title ?? 'Untitled', color: payload.color ?? '#64748B' });
      update = async (id: string, payload: any) => ({ id, ...payload, updatedAt: new Date().toISOString() });
      delete = async (_id: string) => true;
      constructor() {}
    }
  };
});

describe('Module CRUD routes (mocked service)', () => {
  it('GET /api/modules returns array', async () => {
    const res = await request(app).get('/api/modules').set('x-user-id', 'default');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/modules creates a module', async () => {
    const res = await request(app).post('/api/modules').set('x-user-id', 'default').send({ title: 'Backend', color: '#10B981' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});
