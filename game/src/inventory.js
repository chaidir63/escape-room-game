export const ITEMS = ['GAUGE NOTE', 'BRASS KEY', 'CRANK', 'LANTERN'];
export function createInventory() { return { note: false, key: false, crank: false, selected: 'note', lantern: true, pop: 0 }; }
export function owns(inventory, item) { return Boolean(inventory[item]); }
export function collect(inventory, item) { if (!inventory[item]) { inventory[item] = true; inventory.selected = item; inventory.pop = 1; return true; } return false; }
export function selectItem(inventory, item) { inventory.selected = item; }
export function updateInventory(inventory, dt) { inventory.pop = Math.max(0, inventory.pop - dt * 3); }
