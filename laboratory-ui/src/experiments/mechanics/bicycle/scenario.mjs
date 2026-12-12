import { bicycleTransmission, standardBicycle } from './model.ts';

export const predictions = { distance: 18, speed: 100 };
export const defaults = standardBicycle;
export const read = (inputs, metric) => {
  const result = bicycleTransmission(inputs);
  return metric === 'speed' ? result.speed : result.distancePerTurn;
};
