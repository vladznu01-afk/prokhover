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

export const limitAngle = 12;
const gravity = 9.81;
const radians = Math.PI / 180;

export function leverMotion({ loadWeight, loadArm, effortArm, appliedForce }: LeverInputs) {
  const loadTorque = loadWeight * loadArm;
  const effortTorque = appliedForce * effortArm;
  const difference = effortTorque - loadTorque;
  const direction = Math.abs(difference) < 1e-8 ? 0 : Math.sign(difference);

  // Near horizontal the two vertical forces have almost constant torque.
  // The ideal board has no mass, so only the load contributes to inertia.
  const inertia = (loadWeight / gravity) * loadArm ** 2;
  const acceleration = difference / inertia;
  const secondsToLimit = direction ? Math.sqrt(2 * limitAngle * radians / Math.abs(acceleration)) : 0;
  // Slow and bound the playback so both quick and slow starts are visible.
  const duration = Math.min(1800, Math.max(400, secondsToLimit * 3000));

  return {
    loadTorque,
    effortTorque,
    balanceForce: loadTorque / effortArm,
    outcome: direction > 0 ? 'lift' : direction < 0 ? 'drop' : 'balance',
    angle: direction * limitAngle,
    duration,
  };
}

export function verticalTravelCm(arm: number, degrees: number) {
  return 100 * arm * Math.sin(Math.abs(degrees) * radians);
}
