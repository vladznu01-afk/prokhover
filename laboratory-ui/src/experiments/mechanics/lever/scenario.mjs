import { leverForces, liftingSetup } from './model.ts';

export const predictions = { lift: 1.05, balance: 1 };
export const defaults = liftingSetup;
export const read = inputs => leverForces(inputs).effortTorque;
