import { integrateRotation, type Rotation } from './physics/planar.ts';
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

type FlywheelFrame = { time: number; rotation: Rotation; minSpeed: number; maxSpeed: number };

export function simulateFlywheel({ rimMass, pulse }: typeof flywheelDefaults) {
  const inertia = rimMass * 0.5 ** 2;
  const initial: FlywheelFrame = {
    time: 0, rotation: { angle: 0, angularVelocity: 8 }, minSpeed: 8, maxSpeed: 8,
  };
  return simulate(initial, (frame, dt) => {
    const time = frame.time + dt;
    // The motor supplies 4 ± pulse N·m; the constant resisting torque is 4 N·m.
    const netTorque = Math.floor((frame.time + dt / 2) * 2) % 2 === 0 ? pulse : -pulse;
    const rotation = integrateRotation(frame.rotation, netTorque, inertia, dt);
    return {
      time, rotation,
      minSpeed: Math.min(frame.minSpeed, rotation.angularVelocity),
      maxSpeed: Math.max(frame.maxSpeed, rotation.angularVelocity),
    };
  }, () => false, 4);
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
