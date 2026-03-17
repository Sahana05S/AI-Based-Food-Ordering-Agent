import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const getMenuItems = async () => {
  const filePath = join(__dirname, '../data/menu.json');
  const data = await readFile(filePath, 'utf-8');
  return JSON.parse(data);
};
