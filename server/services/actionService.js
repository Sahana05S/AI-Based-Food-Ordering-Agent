import { getItemByName } from './recommendationService.js';

export const generateActions = async (intentData) => {
  if (intentData.intent !== 'order') return [];
  
  const actions = [];
  
  for (const itemRequest of intentData.items) {
    const itemInfo = await getItemByName(itemRequest.name);
    
    if (itemInfo) {
      actions.push({
        action: "add_item",
        item: itemInfo.name,
        quantity: itemRequest.quantity,
        resolvedItemData: itemInfo
      });
    } else {
      actions.push({
        action: "item_not_found",
        item: itemRequest.name,
        quantity: itemRequest.quantity
      });
    }
  }
  
  return actions;
};
