import { getMenuItems } from '../services/menuService.js';

export const getMenu = async (req, res) => {
  try {
    const menuItems = await getMenuItems();
    res.json({ success: true, count: menuItems.length, data: menuItems });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch menu' });
  }
};
