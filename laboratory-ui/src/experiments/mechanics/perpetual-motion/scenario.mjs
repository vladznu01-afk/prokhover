import { energyDefaults, simulateEnergy } from './model.ts';

export const predictions = { loss: 0, energy: 6.4 };
export const defaults = energyDefaults;
export const read = (inputs, metric) => {
  const frame = simulateEnergy(inputs).frames.at(-1);
  return metric === 'stored' ? frame.energy : frame[metric];
};
