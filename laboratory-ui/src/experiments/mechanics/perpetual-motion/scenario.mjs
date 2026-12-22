import { outcomes } from './model.ts';
export { defaults } from './model.ts';

export const predictions = { restore: 0, engine: 240, cooling: 4 };
export const read = (inputs, metric) => outcomes(inputs)[metric];
