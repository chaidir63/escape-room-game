export const TIDE_MIN = 0.12, TIDE_MAX = 0.92;
export function createTide(level = 0.48) { return { level, target: level, velocity: 0, phase: 0 }; }
export function turnTide(tide, direction) { tide.target = Math.max(TIDE_MIN, Math.min(TIDE_MAX, tide.target + direction * 0.02)); }
export function setTide(tide, level) { tide.level = tide.target = level; tide.velocity = 0; }
export function updateTide(tide, dt) {
  const force = (tide.target - tide.level) * 13 - tide.velocity * 5.2;
  tide.velocity += force * dt; tide.level += tide.velocity * dt; tide.phase += dt * (1.4 + Math.abs(tide.velocity) * 3);
}
export function crateOnShelf(tide) { return tide.level >= 0.78; }
export function keyAtHook(tide) { return tide.level >= 0.36 && tide.level <= 0.74; }
export function inBalanceBand(tide, variant) { return Math.abs(tide.level - variant.bandCenter) <= variant.bandHalf; }
