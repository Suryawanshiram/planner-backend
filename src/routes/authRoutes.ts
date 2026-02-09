import express from 'express';
import { UserRepository } from '../repositories/userRepository';
import { AuthService } from '../auth/authService';

const router = express.Router();
const userRepo = new UserRepository();
const auth = new AuthService(userRepo);

router.post('/register', async (req, res) => {
  const { email, password } = req.body as any;
  if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });
  try {
    const token = await auth.register(email, password);
    res.json({ token });
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body as any;
  if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });
  try {
    const token = await auth.login(email, password);
    res.json({ token });
  } catch (e) {
    res.status(401).json({ error: (e as Error).message });
  }
});

export default router;
