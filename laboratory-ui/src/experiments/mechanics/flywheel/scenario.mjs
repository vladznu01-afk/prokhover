import { flywheelDefaults, simulateFlywheel } from './model.ts';

export const predictions = { variation: 12 };
export const defaults = flywheelDefaults;
export const read = inputs => {
  const frame = simulateFlywheel(inputs).frames.at(-1);
  return frame.maxSpeed - frame.minSpeed;
};
