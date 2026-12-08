import type { Rotation } from './physics/planar.ts';
import { simulate } from './physics/simulation.ts';

export const rollingDefaults = { driveTeeth: 20, drivenTeeth: 40, thickness: 4 };
export const sewingDefaults = { stitchLength: 3, stitchesPerMinute: 60 };
export const flywheelDefaults = { rimMass: 8, pulse: 3 };
export const energyDefaults = { resistance: 0.8, motorTorque: 0 };

export function rollingMill({ driveTeeth, drivenTeeth, thickness }: typeof rollingDefaults) {
  const turns = driveTeeth / drivenTeeth;
  return { turns, torqueRatio: 1 / turns, lengthRatio: 8 / thickness };
}

export function stitching({ stitchLength, stitchesPerMinute }: typeof sewingDefaults) {
  return { density: 100 / stitchLength, feed: stitchLength * stitchesPerMinute };
}

export function timedRun(duration: number) {
  return simulate(0, (time, dt) => Math.min(duration, time + dt), time => time === duration, duration + 1 / 120);
}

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

type EnergyFrame = { time: number; rotation: Rotation; workIn: number; heat: number; energy: number };
const energyInertia = 2;
export const initialRotorEnergy = energyInertia * 8 ** 2 / 2;

export function simulateEnergy({ resistance, motorTorque }: typeof energyDefaults) {
  const initial: EnergyFrame = {
    time: 0, rotation: { angle: 0, angularVelocity: 8 }, workIn: 0, heat: 0, energy: initialRotorEnergy,
  };
  return simulate(initial, (frame, dt) => {
    const time = frame.time + dt;
    // Closed form for I·dω/dt = motorTorque − resistance·ω.
    const decay = resistance / energyInertia;
    // The limit at zero resistance is constant angular acceleration.
    const acceleration = motorTorque / energyInertia;
    let angularVelocity = 8 + acceleration * time;
    let angle = 8 * time + acceleration * time ** 2 / 2;
    if (decay > 0) {
      const cruisingSpeed = motorTorque / resistance;
      const transient = 8 - cruisingSpeed;
      angularVelocity = cruisingSpeed + transient * Math.exp(-decay * time);
      angle = cruisingSpeed * time + transient * -Math.expm1(-decay * time) / decay;
    }
    const workIn = motorTorque * angle;
    const energy = energyInertia * angularVelocity ** 2 / 2;
    return {
      time, rotation: { angle, angularVelocity }, workIn,
      heat: Math.max(0, initialRotorEnergy + workIn - energy), energy,
    };
  }, () => false, 6);
}
