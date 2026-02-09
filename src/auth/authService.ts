import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/userRepository';
import type { User } from '../types';
import { generateId } from '../utils/id';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const SALT_ROUNDS = 10;

export class AuthService {
  constructor(private userRepo: UserRepository) {}

  async register(email: string, password: string): Promise<string> {
    const existing = await this.userRepo.findByEmail(email);
    if (existing) throw new Error('User exists');
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const id = generateId();
    const user: User = { id, email, passwordHash: hash };
    await this.userRepo.create(user);
    const token = jwt.sign({ userId: id, email }, JWT_SECRET, { expiresIn: '1h' });
    return token;
  }

  async login(email: string, password: string): Promise<string> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new Error('Invalid credentials');
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    return token;
  }
}

export default AuthService;
