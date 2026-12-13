import { gravity, integrateRotation, radiansPerDegree, type Rotation } from '../../../physics/planar.ts';
import { simulate } from '../../../physics/simulation.ts';

export type CraneInputs = {
  mass: number;
  targetReach: number;
  cableLength: number;
  trolleyAcceleration: number;
};

export const startReach = 5;
export const standardCrane: CraneInputs = {
  mass: 2,
  targetReach: 20,
  cableLength: 8,
  trolleyAcceleration: 1.2,
};

export type CraneFrame = {
  time: number;
  reach: number;
  rotation: Rotation;
  peakSway: number;
  phase: 'accelerating' | 'braking' | 'stationary';
};

export function craneMoment(massTonnes: number, reach: number) {
  return massTonnes * gravity * reach;
}

export function travelTime({ targetReach, trolleyAcceleration }: CraneInputs) {
  return 2 * Math.sqrt((targetReach - startReach) / trolleyAcceleration);
}

export function simulateCrane(inputs: CraneInputs) {
  const { mass, targetReach, cableLength, trolleyAcceleration } = inputs;
  const stopTime = travelTime(inputs);
  const halfTime = stopTime / 2;
  const duration = stopTime + 5;
  const inertia = mass * 1000 * cableLength ** 2;
  const damping = 0.32;
  const initial: CraneFrame = {
    time: 0,
    reach: startReach,
    rotation: { angle: 0, angularVelocity: 0 },
    peakSway: 0,
    phase: 'accelerating',
  };

  function next(frame: CraneFrame, dt: number): CraneFrame {
    const time = frame.time + dt;
    const midpoint = frame.time + dt / 2;
    const acceleration = midpoint < halfTime ? trolleyAcceleration
      : midpoint < stopTime ? -trolleyAcceleration : 0;
    const phase = time < halfTime ? 'accelerating' : time < stopTime ? 'braking' : 'stationary';
    const reach = phase === 'accelerating'
      ? startReach + trolleyAcceleration * time ** 2 / 2
      : targetReach - trolleyAcceleration * Math.max(0, stopTime - time) ** 2 / 2;

    // In the moving trolley frame gravity acts down and the trolley acceleration acts back.
    // The line is fixed in length, so its tension contributes no torque about the trolley.
    const { angle, angularVelocity } = frame.rotation;
    const restoringTorque = -mass * 1000 * cableLength *
      (gravity * Math.sin(angle) + acceleration * Math.cos(angle));
    const rotation = integrateRotation(frame.rotation, restoringTorque - damping * inertia * angularVelocity, inertia, dt);
    const sway = Math.abs(rotation.angle) / radiansPerDegree;
    return { time, phase, reach, rotation, peakSway: Math.max(sway, frame.peakSway) };
  }

  return simulate(initial, next, frame => frame.time >= duration, duration);
}
