import { bicycleTransmission, standardBicycle } from './model.ts';

export const predictions = { distance: 18, climb: 24, speed: 100 };
export const defaults = standardBicycle;
export const read = (inputs, metric) => {
  const result = bicycleTransmission(inputs);
  return metric === 'distance' ? result.distancePerTurn : result[metric];
};
