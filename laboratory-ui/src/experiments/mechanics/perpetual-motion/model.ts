// One batch of water, fixed height. All values are in joules per cycle.
export const energyDefaults = { lamp: 10, supply: 0 };
export const drop = 100;
export const losses = 20;

export function budget({ lamp, supply }: typeof energyDefaults) {
  const available = drop + supply - lamp - losses;
  return { available, shortfall: Math.max(0, drop - available), surplus: Math.max(0, available - drop) };
}

export function simulateEnergy(inputs: typeof energyDefaults) {
  return { frames: [budget(inputs)], stepSeconds: 1 };
}
