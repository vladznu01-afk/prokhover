// Identical lamps draw constant power. The time unit is one full descent with one lamp.
export const dropFraction = (lamps: number, time: number) => Math.min(1, lamps * time);

export const nextGap = (gap: number) => gap / 2;

export function spin() {
  // Constant opposing torque brings one rotor to rest in six seconds.
  // Stored kinetic energy scales with angular speed squared.
  const frames = Array.from({ length: 361 }, (_, i) => {
    const t = i / 360;
    return { free: 1440 * t, loaded: 1440 * (t - t * t / 2), stored: 100 * (1 - t) ** 2 };
  });
  return { frames, stepSeconds: 1 / 60 };
}
