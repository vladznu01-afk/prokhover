export const defaults = { lamp: 1, battery: 0 };
export const capacity = 5;

// At fixed head each unit of energy can lift one litre. One unit becomes heat.
export function waterLevels({ lamp, battery }: typeof defaults) {
  const upper = Math.min(capacity, capacity - 1 - lamp + battery);
  return { upper, lower: capacity - upper };
}

export function simulateWater(inputs: typeof defaults) {
  return { frames: [waterLevels(inputs)], stepSeconds: 1 };
}

// The upper reservoir is split into supply and return so each litre falls once.
// The pump runs from the generator while water is flowing through the wheel.
export function waterCycle(inputs: typeof defaults) {
  const { upper, lower } = waterLevels(inputs);
  const frames = Array.from({ length: 301 }, (_, i) => {
    const fraction = i / 300;
    return { supply: capacity * (1 - fraction), upper: upper * fraction, lower: lower * fraction };
  });
  return { frames, stepSeconds: 1 / 60 };
}
