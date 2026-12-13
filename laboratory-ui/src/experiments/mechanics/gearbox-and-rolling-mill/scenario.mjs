import { rollingDefaults, rollingMill } from './model.ts';

export const predictions = { turns: 50, torque: 16, length: 5 };
export const defaults = rollingDefaults;
export const read = (inputs, metric) => rollingMill(inputs)[metric];
