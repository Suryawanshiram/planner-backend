import express from 'express';
import { ModuleRepository } from '../repositories/moduleRepository';
import { ModuleService } from '../services/moduleService';

const router = express.Router();
const repo = new ModuleRepository();
const service = new ModuleService(repo);

router.get('/modules', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) ?? 'default';
  const modules = await service.list(userId);
  res.json(modules);
});

router.post('/modules', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) ?? 'default';
  const payload = { ...req.body, userId } as any;
  const m = await service.create(payload);
  res.status(201).json(m);
});

router.get('/modules/:id', async (req, res) => {
  const userId = (req.headers['x-user-id'] as string) ?? 'default';
  const { id } = req.params;
  const m = await service.getOne(userId, id);
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json(m);
});

router.put('/modules/:id', async (req, res) => {
  const { id } = req.params;
  const payload = req.body as Partial<any>;
  const m = await service.update(id, payload);
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json(m);
});

router.patch('/modules/:id', async (req, res) => {
  const { id } = req.params;
  const payload = req.body as Partial<any>;
  const m = await service.update(id, payload);
  if (!m) return res.status(404).json({ error: 'Not found' });
  res.json(m);
});

router.delete('/modules/:id', async (req, res) => {
  const { id } = req.params;
  const ok = await service.delete(id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

export default router;
