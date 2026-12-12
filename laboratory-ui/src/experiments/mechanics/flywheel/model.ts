import type { Rotation } from '../../../physics/planar.ts';
import { simulate } from '../../../physics/simulation.ts';

export const flywheelDefaults = { rimMass: 8, pulse: 3 };

export const flywheelStartSpeed = 8;
export const flywheelMaxSpeed = 10;
export const flywheelRunTime = 4;
const halfCycle = 0.5;

type FlywheelFrame = {
  time: number;
  cycleTime: number;
  rotation: Rotation;
  minSpeed: number;
  maxSpeed: number;
  energy: number;
  charging: boolean;
};

export function flywheelState({ rimMass, pulse }: typeof flywheelDefaults, time: number): FlywheelFrame {
  const inertia = rimMass * 0.5 ** 2;
  const acceleration = pulse / inertia;
  const cycle = Math.floor(time);
  const phase = time - cycle;
  const risingTime = Math.min(phase, halfCycle);
  const fallingTime = Math.max(0, phase - halfCycle);

  // The drive supplies 4 ± pulse N·m against a constant 4 N·m load.
  // Integrate the triangular speed fluctuation over whole cycles and the remaining phase.
  const angularVelocity = flywheelStartSpeed + acceleration * (risingTime - fallingTime);
  const speedArea = cycle * halfCycle ** 2 + risingTime ** 2 / 2
    + halfCycle * fallingTime - fallingTime ** 2 / 2;
  return {
    time,
    cycleTime: phase,
    rotation: { angle: flywheelStartSpeed * time + acceleration * speedArea, angularVelocity },
    minSpeed: flywheelStartSpeed,
    maxSpeed: flywheelStartSpeed + acceleration * Math.min(time, halfCycle),
    energy: inertia * angularVelocity ** 2 / 2,
    charging: phase < halfCycle,
  };
}

export function simulateFlywheel(settings: typeof flywheelDefaults) {
  return simulate(flywheelState(settings, 0), (frame, dt) => {
    const step = Math.round(frame.time / dt) + 1;
    return flywheelState(settings, Math.min(flywheelRunTime, step * dt));
  }, frame => frame.time >= flywheelRunTime, flywheelRunTime);
}
