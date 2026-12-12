import { simulateClock, standardClock } from './model.ts';

export const predictions = { period: 0.55 };
export const defaults = standardClock;
export const read = inputs => 2 * simulateClock(inputs).frames.at(-1).halfCycle;
