import {
  firstContact, gravity, integrateBody, integrateRotation, radiansPerDegree, rotate, tangentVelocity,
} from '../../../physics/planar.ts';
import type { Body, Point, Rotation, Surface } from '../../../physics/planar.ts';
import { simulate } from '../../../physics/simulation.ts';

export type LeverInputs = {
  loadWeight: number;
  loadArm: number;
  effortArm: number;
  appliedForce: number;
};

export const standardLever: LeverInputs = {
  loadWeight: 100,
  loadArm: 0.5,
  effortArm: 1,
  appliedForce: 60,
};

export const liftingSetup = { ...standardLever, loadArm: 0.6, effortArm: 0.5 };
export const handStep = 0.05;

export const leverGeometry = {
  halfLength: 1.65,
  surfaceHeight: 1 / 14,
  groundY: -81 / 140,
  stoneRadius: 0.15,
};

const stopAngle = 16 * radiansPerDegree;
const boardMass = 7;

export type LeverPhase = 'moving' | 'airborne' | 'landed' | 'balanced' | 'stopped';

export type LeverFrame = {
  rotation: Rotation;
  stone: Body;
  phase: LeverPhase;
  launchSpeed: number;
};

export function leverForces({ loadWeight, loadArm, effortArm, appliedForce }: LeverInputs) {
  const loadTorque = loadWeight * loadArm;
  const effortTorque = appliedForce * effortArm;
  const net = effortTorque - loadTorque;
  return {
    loadTorque,
    effortTorque,
    balanceForce: loadTorque / effortArm,
    outcome: Math.abs(net) < 1e-8 ? 'balance' : net > 0 ? 'lift' : 'drop',
  } as const;
}

export function verticalTravelCm(arm: number, degrees: number) {
  return 100 * arm * Math.sin(Math.abs(degrees) * radiansPerDegree);
}

export function simulateLever(inputs: LeverInputs, observeTiltOnly = false) {
  const { halfLength, surfaceHeight, groundY, stoneRadius } = leverGeometry;
  const loadOffset = { x: -inputs.loadArm, y: surfaceHeight + stoneRadius };
  const pushOffset = { x: inputs.effortArm, y: surfaceHeight };
  const inertia = boardMass * halfLength ** 2 / 3 +
    inputs.loadWeight / gravity * (loadOffset.x ** 2 + loadOffset.y ** 2);
  const floor: Surface = { centre: { x: 0, y: groundY }, normal: { x: 0, y: 1 }, halfLength: Infinity };
  const still = { x: 0, y: 0 };
  const initial: LeverFrame = {
    rotation: { angle: 0, angularVelocity: 0 },
    stone: { position: loadOffset, velocity: still },
    phase: leverForces(inputs).outcome === 'balance' ? 'balanced' : 'moving',
    launchSpeed: 0,
  };

  function next(frame: LeverFrame, dt: number): LeverFrame {
    if (frame.phase === 'airborne') {
      const stone = integrateBody(frame.stone, { x: 0, y: -gravity }, dt);
      const board: Surface = {
        centre: rotate({ x: 0, y: surfaceHeight }, frame.rotation.angle),
        normal: rotate({ x: 0, y: 1 }, frame.rotation.angle),
        halfLength,
      };
      const contact = firstContact(frame.stone.position, stone.position, stoneRadius, [board, floor]);
      return contact
        ? { ...frame, stone: { position: contact, velocity: still }, phase: 'landed' }
        : { ...frame, stone };
    }

    const torque = -inputs.loadWeight * frame.stone.position.x -
      inputs.appliedForce * rotate(pushOffset, frame.rotation.angle).x;
    const rotation = integrateRotation(frame.rotation, torque, inertia, dt);
    if (Math.abs(rotation.angle) < stopAngle) {
      const position = rotate(loadOffset, rotation.angle);
      return { ...frame, rotation, stone: { position, velocity: tangentVelocity(position, rotation.angularVelocity) } };
    }

    const angle = Math.sign(rotation.angle) * stopAngle;
    const fraction = (angle - frame.rotation.angle) / (rotation.angle - frame.rotation.angle);
    const impactSpeed = frame.rotation.angularVelocity + fraction *
      (rotation.angularVelocity - frame.rotation.angularVelocity);
    const position: Point = rotate(loadOffset, angle);
    const velocity = tangentVelocity(position, impactSpeed);
    // The upward-moving stone keeps its tangential speed when the beam hits the stop.
    const launches = velocity.y > 0;
    return {
      rotation: { angle, angularVelocity: 0 },
      stone: { position, velocity: launches ? velocity : still },
      phase: launches ? 'airborne' : 'stopped',
      launchSpeed: launches ? Math.hypot(velocity.x, velocity.y) : 0,
    };
  }

  return simulate(initial, next, frame =>
    (observeTiltOnly && Math.abs(frame.rotation.angle) >= 8 * radiansPerDegree) ||
    (frame.phase !== 'moving' && frame.phase !== 'airborne'));
}
