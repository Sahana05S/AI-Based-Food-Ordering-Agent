import express from 'express';
import { parseUserIntent } from '../ai/geminiService.js';
import { getIntentRecommendations, getHistoryRecommendations } from '../services/recommendationService.js';
import { generateActions } from '../services/actionService.js';
import { authenticate } from '../middleware/authMiddleware.js';
import fs from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

router.post('/ai/intent', authenticate, async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }
    
    const intentData = await parseUserIntent(query);
    
    // Log intent query tracking directly to user's history
    const historyPath = join(__dirname, '../data/userHistory.json');
    const allHistory = JSON.parse(await fs.readFile(historyPath, 'utf8'));
    const userHistory = allHistory.find(h => h.userId === req.user.userId);
    if (userHistory) {
      userHistory.geminiLogs.push({ timestamp: new Date().toISOString(), query, response: intentData });
      await fs.writeFile(historyPath, JSON.stringify(allHistory, null, 2));
    }

    res.json(intentData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to parse intent" });
  }
});

router.post('/recommend/intent', authenticate, async (req, res) => {
  try {
    const filters = req.body;
    const recommendations = await getIntentRecommendations(filters);
    res.json(recommendations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

router.get('/recommend/history', authenticate, async (req, res) => {
  try {
    const recommendations = await getHistoryRecommendations(req.user.userId);
    res.json(recommendations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch history recommendations" });
  }
});

router.post('/action', authenticate, async (req, res) => {
  try {
    const intentData = req.body;
    const actions = await generateActions(intentData);

    // Save added items implicitly to user orderHistory and favorites to build their profile!
    const addedItems = actions.filter(a => a.action === 'add_item').map(a => ({
        id: a.resolvedItemData.id,
        name: a.item,
        qty: a.quantity,
        price: a.resolvedItemData.price,
        category: a.resolvedItemData.category
    }));

    if (addedItems.length > 0) {
      const historyPath = join(__dirname, '../data/userHistory.json');
      const allHistory = JSON.parse(await fs.readFile(historyPath, 'utf8'));
      const userHistory = allHistory.find(h => h.userId === req.user.userId);
      if (userHistory) {
          const total = addedItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
          userHistory.orderHistory.push({
              orderId: `ORD_${Date.now()}`,
              date: new Date().toISOString().split('T')[0],
              items: addedItems.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
              total
          });
          
          addedItems.forEach(item => {
              if(!userHistory.favoriteItems.includes(item.id)) userHistory.favoriteItems.push(item.id);
              if(!userHistory.frequentCategories.includes(item.category)) userHistory.frequentCategories.push(item.category);
          });
          await fs.writeFile(historyPath, JSON.stringify(allHistory, null, 2));
      }
    }

    res.json(actions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate actions" });
  }
});

export default router;
