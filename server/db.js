import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, 'store.json');

const DEFAULT_DATA = {
  users: [],
  user_game_state: {},
};

async function readDb() {
  try {
    const content = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return { ...DEFAULT_DATA };
    }
    throw err;
  }
}

async function writeDb(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function normalizeUser(user) {
  if (!user) return null;
  return { ...user };
}

export async function initDb() {
  const data = await readDb();
  await writeDb(data);
}

export async function getAllUsers() {
  const db = await readDb();
  return db.users.map(normalizeUser);
}

export async function getUserByEmail(email) {
  const db = await readDb();
  return normalizeUser(db.users.find(user => user.email === email?.toLowerCase()));
}

export async function getUserByUsername(username) {
  const db = await readDb();
  return normalizeUser(db.users.find(user => user.username === username?.toLowerCase()));
}

export async function getUserById(id) {
  const db = await readDb();
  return normalizeUser(db.users.find(user => user.id === id));
}

export async function createUser(user) {
  const db = await readDb();
  db.users.push(user);
  await writeDb(db);
  return normalizeUser(user);
}

export async function updateUser(id, updates) {
  const db = await readDb();
  const userIndex = db.users.findIndex(user => user.id === id);
  if (userIndex === -1) return null;
  db.users[userIndex] = {
    ...db.users[userIndex],
    ...updates,
    updated_at: new Date().toISOString(),
  };
  await writeDb(db);
  return normalizeUser(db.users[userIndex]);
}

export async function getUserGameState(userId) {
  const db = await readDb();
  return db.user_game_state[userId] ?? null;
}

export async function setUserGameState(userId, state) {
  const db = await readDb();
  db.user_game_state[userId] = state;
  await writeDb(db);
}
