import type { Copy } from './format';

export type LabProps = { demo?: boolean; copy: Copy; challenges: Challenge[] };

export type Challenge = {
  id: string;
  labels: Copy;
  control: string;
  metric: string;
  target: number;
  tolerance?: number;
  maximum?: boolean;
  firstAboveStep?: number;
};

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
