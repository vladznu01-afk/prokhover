import { simulateClock, standardClock } from './model.ts';

export const predictions = { period: 0.55, tick: 0.8 };
export const defaults = standardClock;
export const read = (inputs, metric) => {
  const { halfCycle } = simulateClock(inputs).frames.at(-1);
  return metric === 'period' ? 2 * halfCycle : halfCycle;
};
