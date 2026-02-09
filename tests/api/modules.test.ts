import request from 'supertest';
import { describe, it, expect, vi } from 'vitest';
import { app } from '../../src/server';

// Mock the ModuleService to isolate routing layer from DB
vi.mock('../../src/services/moduleService', () => {
  return {
    ModuleService: class {
      list = async () => {
        return [{
          id: 'm1',
          userId: 'default',
          title: 'Frontend',
          color: '#4F46E5',
          totalSubmodules: 3,
          completedSubmodules: 1,
        }];
      };
      constructor() {}
      // mimic async list signature
      async listAsync(userId: string) {
        return this.list();
      }
    }
  };
});

describe('GET /api/modules', () => {
  it('returns a list of modules (mocked)', async () => {
    const res = await request(app).get('/api/modules').set('x-user-id', 'default');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]?.title).toBe('Frontend');
  });
});
