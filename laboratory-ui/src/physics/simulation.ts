export type Simulation<State> = { frames: readonly State[]; stepSeconds: number };

export function simulate<State>(
  initial: State,
  step: (state: State, seconds: number) => State,
  finished: (state: State) => boolean,
  duration = 8,
): Simulation<State> {
  const stepSeconds = 1 / 120;
  const frames = [initial];
  let state = initial;
  for (let frame = 0; frame < Math.ceil(duration / stepSeconds) && !finished(state); frame += 1) {
    state = step(state, stepSeconds);
    frames.push(state);
  }
  return { frames, stepSeconds };
}

export function timedRun(duration: number) {
  return simulate(0, (time, dt) => Math.min(duration, time + dt), time => time === duration, duration + 1 / 120);
}
