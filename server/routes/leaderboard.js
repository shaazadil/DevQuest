import { Router } from 'express';
import { getAllUsers } from '../db.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, async (req, res) => {
  try {
    const users = await getAllUsers();
    const entries = users
      .sort((a, b) => b.total_xp - a.total_xp || b.level - a.level || b.streak - a.streak)
      .slice(0, 50)
      .map((row, i) => ({
        id: row.id,
        name: row.name,
        avatar: row.avatar,
        xp: row.total_xp,
        level: row.level,
        streak: row.streak,
        rank: i + 1,
        isUser: req.userId === row.id,
      }));

    res.json({ entries });
  } catch (err) {
    console.error('Leaderboard error:', err);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

export default router;
