import type { Rotation } from '../../../physics/planar.ts';
import { simulate } from '../../../physics/simulation.ts';

export const energyDefaults = { resistance: 0.8, motorTorque: 0 };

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
