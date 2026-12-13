import { simulate } from '../../../physics/simulation.ts';

export type BicycleInputs = { front: number; rear: number; cadence: number };
export const standardBicycle = { front: 36, rear: 24, cadence: 60 };
const wheelCircumference = 2.1;

export function bicycleTransmission({ front, rear, cadence }: BicycleInputs) {
  const ratio = front / rear;
  const distancePerTurn = ratio * wheelCircumference;
  return { ratio, distancePerTurn, speed: distancePerTurn * cadence * 0.06, torqueMultiplier: 1 / ratio };
}

export function simulateBicycle(inputs: BicycleInputs) {
  const runTime = 120 / inputs.cadence;
  return simulate(0,
    (turns, dt) => Math.min(2, turns + inputs.cadence / 60 * dt),
    turns => turns === 2, runTime + 1 / 120);
}

// Same hill, wheels and crank length. At constant speed the wheel torque is fixed.
export const hillGears = [16, 32].map(rear => {
  const inputs = { front: 32, rear, cadence: 60 };
  const { distancePerTurn, torqueMultiplier } = bicycleTransmission(inputs);
  return { inputs, distancePerTurn, torqueMultiplier };
});
export const hillDistance = hillGears[0].distancePerTurn;
