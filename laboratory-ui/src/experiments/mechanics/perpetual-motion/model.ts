export const defaults = { lamp: 1, battery: 0 };

// Fixed lift height: the share of the initial energy available for pumping
// is also the share of water returned. Values illustrate one pass, not a real pump.
export function waterLevels({ lamp, battery }: typeof defaults) {
  const friction = 20;
  const upper = Math.min(100, 100 - friction - lamp * 20 + battery * 20);
  return { upper, lower: 100 - upper };
}

export function simulateWater(inputs: typeof defaults) {
  return { frames: [waterLevels(inputs)], stepSeconds: 1 };
}

// Illustrate one transfer and return at constant flow. The lab grades only the final levels.
export function waterCycle(inputs: typeof defaults) {
  const returned = waterLevels(inputs).upper;
  const frames = Array.from({ length: 241 }, (_, i) => {
    const upper = i <= 120 ? 100 * (120 - i) / 120 : returned * (i - 120) / 120;
    return { upper, lower: 100 - upper };
  });
  return { frames, stepSeconds: 1 / 60 };
}
