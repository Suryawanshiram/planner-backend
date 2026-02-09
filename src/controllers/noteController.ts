import express from 'express';
import { NoteRepository } from '../repositories/noteRepository';
import { NoteService } from '../services/noteService';

const router = express.Router({ mergeParams: true });
const repo = new NoteRepository();
const service = new NoteService(repo);
router.get('/submodules/:submoduleId/notes', async (req, res) => {
  const submoduleId = req.params.submoduleId;
  const notes = await service.list(submoduleId);
  res.json(notes);
});

router.post('/submodules/:submoduleId/notes', async (req, res) => {
  const submoduleId = req.params.submoduleId;
  const payload = req.body as any;
  const note = await service.create(submoduleId, payload);
  res.status(201).json(note);
});

router.get('/submodules/:submoduleId/notes/:id', async (req, res) => {
  const { id } = req.params;
  const n = await service.getOne(id);
  if (!n) return res.status(404).json({ error: 'Not found' });
  res.json(n);
});

router.patch('/submodules/:submoduleId/notes/:id', async (req, res) => {
  const { id } = req.params;
  const payload = req.body as Partial<import('../types').Note>;
  const n = await service.update(id, payload as any);
  if (!n) return res.status(404).json({ error: 'Not found' });
  res.json(n);
});

router.delete('/submodules/:submoduleId/notes/:id', async (req, res) => {
  const { id } = req.params;
  const ok = await service.delete(id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

export default router;
