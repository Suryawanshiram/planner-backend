import express from 'express';
import { SubmoduleRepository } from '../repositories/submoduleRepository';
import { SubmoduleService } from '../services/submoduleService';

const router = express.Router({ mergeParams: true });
const repo = new SubmoduleRepository();
const service = new SubmoduleService(repo);
router.get('/modules/:moduleId/submodules', async (req, res) => {
  const moduleId = req.params.moduleId;
  const subs = await service.list(moduleId);
  res.json(subs);
});

router.post('/modules/:moduleId/submodules', async (req, res) => {
  const moduleId = req.params.moduleId;
  const payload = req.body as any;
  const sub = await service.create(moduleId, payload);
  res.status(201).json(sub);
});

router.get('/modules/:moduleId/submodules/:id', async (req, res) => {
  const { moduleId, id } = req.params;
  const s = await service.getOne(id);
  if (!s) return res.status(404).json({ error: 'Not found' });
  res.json(s);
});

router.patch('/modules/:moduleId/submodules/:id', async (req, res) => {
  const { id } = req.params;
  const payload = req.body as Partial<import('../types').Submodule>;
  const s = await service.update(id, payload as any);
  if (!s) return res.status(404).json({ error: 'Not found' });
  res.json(s);
});

router.delete('/modules/:moduleId/submodules/:id', async (req, res) => {
  const { id } = req.params;
  const ok = await service.delete(id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

export default router;
