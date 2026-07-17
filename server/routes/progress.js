import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { extractPersistedState } from '../gameState.js';
import { getUserById, updateUser, setUserGameState } from '../db.js';

const router = Router();

router.put('/', authMiddleware, async (req, res) => {
  try {
    const { gameState } = req.body;
    if (!gameState) {
      return res.status(400).json({ error: 'gameState is required' });
    }

    const persisted = extractPersistedState(gameState);

    await setUserGameState(req.userId, persisted);

    await updateUser(req.userId, {
      total_xp: gameState.totalXP || 0,
      level: gameState.level || 1,
      streak: gameState.streak || 0,
      name: gameState.profile?.name,
      avatar: gameState.profile?.avatar,
      bio: gameState.profile?.bio || '',
    });

    res.json({ success: true });
  } catch (err) {
    console.error('Progress sync error:', err);
    res.status(500).json({ error: 'Failed to sync progress' });
  }
});

router.delete('/', authMiddleware, async (req, res) => {
  try {
    const { buildInitialState } = await import('../gameState.js');
    const user = await getUserById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const initialState = buildInitialState({
      name: user.name,
      username: user.username,
      avatar: user.avatar,
    });

    await setUserGameState(req.userId, initialState);
    await updateUser(req.userId, { total_xp: 0, level: 1, streak: 0 });

    res.json({ gameState: initialState });
  } catch (err) {
    console.error('Reset error:', err);
    res.status(500).json({ error: 'Failed to reset progress' });
  }
});

export default router;
