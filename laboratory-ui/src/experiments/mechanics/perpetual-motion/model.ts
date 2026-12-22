export const defaults = { lamp: 20, sink: 300, steps: 2 };

export function outcomes({ lamp, sink, steps }: typeof defaults) {
  // A reversible engine rejects Q_in * T_cold / T_hot. All slider stops yield whole joules.
  const rejected = 100 * sink / 600;
  return { lift: 100 - lamp, work: 100 - rejected, rejected, temperature: 320 / 2 ** steps };
}

export function trial(settings: typeof defaults) {
  return { frames: [outcomes(settings)], stepSeconds: 1 };
}

export function spin() {
  // Constant opposing torque brings one rotor to rest in six seconds.
  // Stored kinetic energy scales with angular speed squared.
  const frames = Array.from({ length: 361 }, (_, i) => {
    const t = i / 360;
    return { free: 1440 * t, loaded: 1440 * (t - t * t / 2), stored: 100 * (1 - t) ** 2 };
  });
  return { frames, stepSeconds: 1 / 60 };
}
