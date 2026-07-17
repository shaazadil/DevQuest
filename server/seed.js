import bcrypt from 'bcryptjs';
import { initDb, getUserByEmail, createUser, setUserGameState } from './db.js';
import { buildInitialState } from './gameState.js';
import { randomUUID } from 'crypto';

const SEED_USERS = [
  { email: 'sarah@devquest.io', name: 'Sarah Chen', username: 'sarahchen', xp: 4850, level: 6, streak: 45 },
  { email: 'marcus@devquest.io', name: 'Marcus Johnson', username: 'marcusj', xp: 3920, level: 5, streak: 32 },
  { email: 'elena@devquest.io', name: 'Elena Rodriguez', username: 'elenar', xp: 3650, level: 5, streak: 28 },
  { email: 'james@devquest.io', name: 'James Wilson', username: 'jamesw', xp: 2100, level: 4, streak: 15 },
  { email: 'priya@devquest.io', name: 'Priya Patel', username: 'priyap', xp: 1850, level: 4, streak: 12 },
  { email: 'david@devquest.io', name: 'David Kim', username: 'davidk', xp: 1620, level: 3, streak: 8 },
  { email: 'lisa@devquest.io', name: 'Lisa Anderson', username: 'lisaa', xp: 1400, level: 3, streak: 6 },
];

async function seed() {
  await initDb();
  const passwordHash = await bcrypt.hash('demo1234', 10);

  for (const seedUser of SEED_USERS) {
    const existing = await getUserByEmail(seedUser.email);
    if (existing) continue;

    const avatar = seedUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const userId = randomUUID();
    const now = new Date().toISOString();

    await createUser({
      id: userId,
      email: seedUser.email,
      password_hash: passwordHash,
      username: seedUser.username,
      name: seedUser.name,
      avatar,
      bio: '',
      total_xp: seedUser.xp,
      level: seedUser.level,
      streak: seedUser.streak,
      created_at: now,
      updated_at: now,
    });

    const state = buildInitialState({
      name: seedUser.name,
      username: seedUser.username,
      avatar,
    });
    state.totalXP = seedUser.xp;
    state.level = seedUser.level;
    state.streak = seedUser.streak;
    state.longestStreak = seedUser.streak;
    state.completedQuests = Math.floor(seedUser.xp / 40);

    await setUserGameState(userId, state);
    console.log(`Seeded: ${seedUser.name}`);
  }

  console.log('Seed complete.');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
