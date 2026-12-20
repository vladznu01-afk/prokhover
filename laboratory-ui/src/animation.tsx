import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Copy } from './format';
import type { Simulation } from './physics/simulation';
import type { Playback } from './physics/use-playback';

type AnimationProps<Settings, State> = {
  defaults: Settings;
  copy: Copy;
  speed?: number;
  simulate: (settings: Settings) => Simulation<State>;
  scene: (settings: Settings, frame: State, copy: Copy, playback: Playback<State>) => ReactNode;
};

export function Animation<Settings, State>({ defaults, simulate, speed = 1, scene, copy }: AnimationProps<Settings, State>) {
  const container = useRef<HTMLDivElement>(null);
  const [simulation] = useState(() => simulate(defaults));
  const [index, setIndex] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? simulation.frames.length - 1 : 0
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const last = simulation.frames.length - 1;
    const frameMs = simulation.stepSeconds * 1000 / speed;
    // Hold the outcome briefly before starting another run.
    const cycleMs = last * frameMs + 900;
    let visible = false;
    let request = 0;
    let start = 0;
    function tick(now: number) {
      const elapsed = Math.max(0, now - start) % cycleMs;
      setIndex(Math.min(last, Math.floor(elapsed / frameMs)));
      request = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(request);
      if (reduced.matches) setIndex(last);
      else if (visible && !document.hidden) {
        start = performance.now();
        request = requestAnimationFrame(tick);
      }
    }
    const observer = typeof IntersectionObserver === 'undefined' ? undefined : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (observer) observer.observe(container.current!);
    else {
      visible = true;
      update();
    }
    reduced.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(request);
      reduced.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [simulation, speed]);

  return <div ref={container} className="lesson-animation">
    {scene(defaults, simulation.frames[index], copy, { simulation, index })}
  </div>;
}
