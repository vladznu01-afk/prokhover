import { energyDefaults, budget } from './model.ts';

export const predictions = { share: 20, refill: 30 };
export const defaults = energyDefaults;
export const read = (inputs, metric) => budget(inputs)[metric];
