import { gravity, integrateRotation, radiansPerDegree, type Rotation } from '../../../physics/planar.ts';
import { simulate } from '../../../physics/simulation.ts';

export type ClockInputs = { length: number; amplitude: number };
export const standardClock = { length: 1, amplitude: 8 };

type ClockFrame = {
  time: number;
  rotation: Rotation;
  ticks: number;
  lastTick: number;
  halfCycle: number;
};

export function simulateClock({ length, amplitude }: ClockInputs) {
  const initial: ClockFrame = {
    time: 0, rotation: { angle: amplitude * radiansPerDegree, angularVelocity: 0 },
    ticks: 0, lastTick: 0, halfCycle: 0,
  };

  function next(frame: ClockFrame, dt: number): ClockFrame {
    // Normalize the inertia to one, so the effective torque here equals angular acceleration.
    const rotation = integrateRotation(frame.rotation, -gravity / length * Math.sin(frame.rotation.angle), 1, dt);
    const time = frame.time + dt;
    if ((frame.rotation.angle >= 0) === (rotation.angle >= 0)) return { ...frame, time, rotation };
    const crossedAt = frame.time + dt * frame.rotation.angle / (frame.rotation.angle - rotation.angle);
    return {
      time, rotation, ticks: frame.ticks + 1, lastTick: crossedAt,
      halfCycle: frame.ticks ? crossedAt - frame.lastTick : 0,
    };
  }

  return simulate(initial, next, () => false, 8);
}
