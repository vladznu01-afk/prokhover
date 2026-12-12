import { simulateCrane, standardCrane } from './model.ts';

export const predictions = { sway: 0.6 };
export const defaults = standardCrane;
export const read = inputs => simulateCrane(inputs).frames.at(-1).peakSway;
