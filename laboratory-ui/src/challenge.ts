import { handStep, leverForces, liftingSetup } from './lever-model.ts';

export type Challenge = {
  control: string;
  metric: string;
  target: number;
  tolerance?: number;
  maximum?: boolean;
  firstAboveStep?: number;
};

export const challenges = {
  lever: {
    control: 'effortArm', metric: 'effortTorque', target: leverForces(liftingSetup).loadTorque,
    firstAboveStep: liftingSetup.appliedForce * handStep,
  },
  crane: { control: 'trolleyAcceleration', metric: 'sway', target: 8, maximum: true },
  bicycle: { control: 'rear', metric: 'distance', target: 4.2 },
  clock: { control: 'length', metric: 'period', target: 1.5, tolerance: 0.03 },
  rolling: { control: 'thickness', metric: 'lengthRatio', target: 1.6 },
  sewing: { control: 'stitchLength', metric: 'density', target: 25 },
  flywheel: { control: 'rimMass', metric: 'variation', target: 0.5 },
  energy: { control: 'motorTorque', metric: 'stored', target: 64 },
} as const satisfies Record<string, Challenge>;

export function assess({ target, tolerance = 0, maximum, firstAboveStep }: Challenge, value: number) {
  // Compare at the same precision as the instruments shown to the learner.
  const difference = Math.round(value * 100) - Math.round(target * 100);
  if (firstAboveStep !== undefined) {
    if (difference < 0) return 'belowGoal';
    if (difference === 0) return 'atLimit';
    return difference > Math.round(firstAboveStep * 100) ? 'aboveGoal' : 'solved';
  }
  const margin = Math.round(tolerance * 100);
  if (difference > margin) return 'aboveGoal';
  if (!maximum && difference < -margin) return 'belowGoal';
  return 'solved';
}
