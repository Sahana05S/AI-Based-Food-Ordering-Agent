import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const usersPath = join(__dirname, '../data/users.json');
const historyPath = join(__dirname, '../data/userHistory.json');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_hackathon';

const getUsers = async () => JSON.parse(await fs.readFile(usersPath, 'utf-8'));
const getHistory = async () => JSON.parse(await fs.readFile(historyPath, 'utf-8'));

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const users = await getUsers();
    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).json({ error: 'Invalid username or password' });

    const validPass = await bcrypt.compare(password, user.passwordHash);
    if (!validPass) return res.status(400).json({ error: 'Invalid username or password' });

    const token = jwt.sign({ userId: user.userId, username: user.username, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { userId: user.userId, username: user.username, name: user.name } });
  } catch (err) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { username, password, name } = req.body;
    const users = await getUsers();
    if (users.find(u => u.username === username)) return res.status(400).json({ error: 'Username already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const userId = `user_${Date.now()}`;
    
    users.push({ userId, username, passwordHash, name });
    await fs.writeFile(usersPath, JSON.stringify(users, null, 2));

    const history = await getHistory();
    history.push({
      userId,
      preferences: { veg: false, spicy: false, healthyPreference: false, budget: null },
      orderHistory: [],
      favoriteItems: [],
      frequentCategories: [],
      geminiLogs: []
    });
    await fs.writeFile(historyPath, JSON.stringify(history, null, 2));

    const token = jwt.sign({ userId, username, name }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { userId, username, name } });
  } catch (err) {
    res.status(500).json({ error: 'Server error during registration' });
  }
});

export default router;
