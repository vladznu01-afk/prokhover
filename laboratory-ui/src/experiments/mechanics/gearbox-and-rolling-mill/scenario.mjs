import { rollingDefaults, rollingMill } from './model.ts';

export const predictions = { length: 5 };
export const defaults = rollingDefaults;
export const read = inputs => rollingMill(inputs).lengthRatio;
