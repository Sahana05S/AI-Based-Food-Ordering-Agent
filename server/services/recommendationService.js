import { getMenuItems } from './menuService.js';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const getIntentRecommendations = async (filters) => {
  let menu = await getMenuItems();
  
  if (filters) {
    if (filters.spicy !== undefined) {
      menu = menu.filter(item => item.spicy === filters.spicy);
    }
    if (filters.veg !== undefined) {
      menu = menu.filter(item => item.veg === filters.veg);
    }
    if (filters.breadBased !== undefined) {
      menu = menu.filter(item => item.breadBased === filters.breadBased);
    }
    if (filters.priceMax !== undefined) {
      menu = menu.filter(item => item.price <= filters.priceMax);
    }
  }
  
  // Return top matching items (up to 5)
  return menu.slice(0, 5);
};

export const getHistoryRecommendations = async (userId) => {
  try {
    const historyPath = join(__dirname, '../data/userHistory.json');
    const userHistoryData = JSON.parse(await readFile(historyPath, 'utf-8'));
    
    // Find history mapped to the requesting user
    const userHist = userHistoryData.find(u => u.userId === userId) || {};
    
    const menu = await getMenuItems();
    const favCategories = userHist.frequentCategories || [];
    const favItems = userHist.favoriteItems || [];

    // Prioritize history-based recommendations
    let recommended = menu.filter(item => favItems.includes(item.id));
    
    if (recommended.length < 5) {
      const more = menu.filter(item => favCategories.includes(item.category) && !favItems.includes(item.id));
      recommended = [...recommended, ...more];
    }
    
    return recommended.slice(0, 5);
  } catch (error) {
    console.error("Error reading history", error);
    const menu = await getMenuItems();
    return menu.slice(0, 5); // Fallback generic
  }
};

export const getItemByName = async (name) => {
  const menu = await getMenuItems();
  return menu.find(item => item.name.toLowerCase().includes(name.toLowerCase()));
};
