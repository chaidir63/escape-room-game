import { codeMatches } from './clues.js';
import { crateOnShelf, inBalanceBand, keyAtHook } from './tide.js';
export function createLocks() { return { keypad: false, cabinet: false, crate: false, crateOpen: false, doorKey: false, crankFit: false, doorOpen: false, jam: 0, wrong: 0 }; }
export function confirmKeypad(locks, variant, entry) { if (locks.keypad) return true; if (codeMatches(variant, entry)) { locks.keypad = true; locks.cabinet = true; return true; } locks.wrong = 0.35; return false; }
export function floatCrate(locks, inventory, tide) { if (!locks.cabinet || !crateOnShelf(tide)) return false; if (!locks.crateOpen) { locks.crateOpen = true; return true; } if (!locks.crate) { locks.crate = true; inventory.crank = true; inventory.selected = 'crank'; return true; } return false; }
export function collectFloatingKey(locks, inventory, tide) { if (!locks.cabinet || !keyAtHook(tide)) return false; inventory.key = true; inventory.selected = 'key'; return true; }
export function useKey(locks, inventory) { if (inventory.key) { locks.doorKey = true; inventory.key = false; return true; } return false; }
export function crankDoor(locks, inventory, tide, variant) {
 if (!locks.doorKey || !inventory.crank) return 'locked';
 if (tide.level > variant.bandCenter + variant.bandHalf) { locks.jam = 0.55; return 'high'; }
 if (!inBalanceBand(tide, variant)) return 'low';
 locks.crankFit = true; locks.doorOpen = true; return 'open';
}
export function updateLocks(locks, dt) { locks.jam = Math.max(0, locks.jam - dt); locks.wrong = Math.max(0, locks.wrong - dt); }
