import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { getUserByUsername, updateUser, getUserById } from '../db.js';

const router = Router();

router.put('/', authMiddleware, async (req, res) => {
  try {
    const { name, username, avatar, bio } = req.body;

    if (username) {
      const existing = await getUserByUsername(username.toLowerCase());
      if (existing && existing.id !== req.userId) {
        return res.status(409).json({ error: 'Username already taken' });
      }
    }

    const user = await getUserById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updated = await updateUser(req.userId, {
      name: name ?? user.name,
      username: username ? username.toLowerCase() : user.username,
      avatar: avatar ?? user.avatar,
      bio: bio ?? user.bio,
    });

    res.json({
      profile: {
        name: updated.name,
        username: updated.username,
        avatar: updated.avatar,
        bio: updated.bio,
        joinedDate: new Date(updated.created_at).toISOString().split('T')[0],
      },
    });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export default router;
