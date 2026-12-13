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
