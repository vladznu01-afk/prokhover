import { energyDefaults, simulateEnergy } from './model.ts';

export const predictions = { energy: 6.4 };
export const defaults = energyDefaults;
export const read = inputs => simulateEnergy(inputs).frames.at(-1).energy;
