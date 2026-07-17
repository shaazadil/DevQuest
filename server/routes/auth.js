import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import {
  getUserByEmail,
  getUserByUsername,
  getUserById,
  createUser,
  getUserGameState,
  setUserGameState,
} from '../db.js';
import { signToken, authMiddleware } from '../middleware/auth.js';
import { buildInitialState, mergeGameState } from '../gameState.js';

const router = Router();

function formatUser(row) {
  return {
    id: row.id,
    email: row.email,
    username: row.username,
    name: row.name,
    avatar: row.avatar,
    bio: row.bio,
    totalXP: row.total_xp,
    level: row.level,
    streak: row.streak,
    createdAt: row.created_at ? new Date(row.created_at) : null,
  };
}

router.post('/register', async (req, res) => {
  try {
    const { email, password, username, name } = req.body;
    if (!email || !password || !username || !name) {
      return res.status(400).json({ error: 'Email, password, username, and name are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const existingEmail = await getUserByEmail(email.toLowerCase());
    const existingUsername = await getUserByUsername(username.toLowerCase());
    if (existingEmail || existingUsername) {
      return res.status(409).json({ error: 'Email or username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const avatar = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const userId = randomUUID();
    const now = new Date().toISOString();

    const user = await createUser({
      id: userId,
      email: email.toLowerCase(),
      password_hash: passwordHash,
      username: username.toLowerCase(),
      name,
      avatar,
      bio: '',
      total_xp: 0,
      level: 1,
      streak: 0,
      created_at: now,
      updated_at: now,
    });

    const initialState = buildInitialState({
      name: user.name,
      username: user.username,
      avatar: user.avatar,
    });

    await setUserGameState(user.id, initialState);

    const token = signToken(user.id);
    res.status(201).json({
      token,
      user: formatUser(user),
      gameState: initialState,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await getUserByEmail(email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const saved = await getUserGameState(user.id);
    const profile = {
      name: user.name,
      username: user.username,
      avatar: user.avatar,
      bio: user.bio,
      joinedDate: new Date(user.created_at).toISOString().split('T')[0],
    };
    const gameState = mergeGameState(saved, profile);

    const token = signToken(user.id);
    res.json({ token, user: formatUser(user), gameState });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await getUserById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const saved = await getUserGameState(req.userId);
    const profile = {
      name: user.name,
      username: user.username,
      avatar: user.avatar,
      bio: user.bio,
      joinedDate: new Date(user.created_at).toISOString().split('T')[0],
    };
    const gameState = mergeGameState(saved, profile);

    res.json({ user: formatUser(user), gameState });
  } catch (err) {
    console.error('Me error:', err);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

export default router;
