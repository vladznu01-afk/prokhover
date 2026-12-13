import { waterLevels } from './model.ts';
export { defaults } from './model.ts';

export const predictions = { lamp: 0, refill: 2 };
export const wordReadings = true;
export const read = (inputs, metric) => waterLevels(inputs)[metric];
