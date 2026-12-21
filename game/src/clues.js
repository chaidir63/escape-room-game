export function gaugeReading(variant) { return variant.code; }
export function codeMatches(variant, entry) { return entry === gaugeReading(variant); }
export function gaugeMarkers(variant) {
  const digits = variant.code.split('').map(Number);
  const start = 120 + variant.clueSlot * 20;
  return digits.map((digit, i) => ({ digit, y: start + i * 35 }));
}
