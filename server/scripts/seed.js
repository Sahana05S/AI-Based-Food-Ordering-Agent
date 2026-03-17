import fs from 'fs';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '../data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const seedPasswords = async () => {
  const users = [
    { username: 'harish', password: 'Harish@123', name: 'Harish' },
    { username: 'demofoodie', password: 'Foodie@123', name: 'Foodie' },
    { username: 'judgeuser', password: 'Judge@123', name: 'Judge' }
  ];

  const hashedUsers = await Promise.all(users.map(async (u, i) => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(u.password, salt);
    return {
      userId: `user_00${i+1}`,
      username: u.username,
      passwordHash: hash,
      name: u.name
    };
  }));

  const history = [
    {
      userId: 'user_001',
      preferences: { veg: false, spicy: true, healthyPreference: false, budget: 500 },
      orderHistory: [
        { orderId: 'ORD_100', date: '2026-03-15', items: [{ id: 43, name: 'Chicken Biryani', qty: 1, price: 280 }], total: 280 },
        { orderId: 'ORD_101', date: '2026-03-16', items: [{ id: 2, name: 'Masala Dosa', qty: 2, price: 90 }], total: 180 }
      ],
      favoriteItems: [43, 2, 47],
      frequentCategories: ['Meals', 'South Indian'],
      geminiLogs: []
    },
    {
      userId: 'user_002',
      preferences: { veg: true, spicy: true, healthyPreference: false, budget: 300 },
      orderHistory: [
        { orderId: 'ORD_200', date: '2026-03-10', items: [{ id: 13, name: 'Veg Noodles', qty: 2, price: 130 }, { id: 15, name: 'Gobi Manchurian', qty: 1, price: 160 }], total: 420 }
      ],
      favoriteItems: [11, 13, 15],
      frequentCategories: ['Chinese'],
      geminiLogs: []
    },
    {
      userId: 'user_003',
      preferences: { veg: true, spicy: false, healthyPreference: true, budget: 400 },
      orderHistory: [
        { orderId: 'ORD_300', date: '2026-03-05', items: [{ id: 23, name: 'Mango Lassi', qty: 1, price: 80 }, { id: 29, name: 'Tender Coconut Water', qty: 1, price: 60 }], total: 140 }
      ],
      favoriteItems: [23, 24, 27, 29],
      frequentCategories: ['Beverages'],
      geminiLogs: []
    }
  ];

  fs.writeFileSync(path.join(dataDir, 'users.json'), JSON.stringify(hashedUsers, null, 2));
  fs.writeFileSync(path.join(dataDir, 'userHistory.json'), JSON.stringify(history, null, 2));

  console.log('✅ Demo Users & History Seeded Successfully!');
}

seedPasswords().catch(console.error);
