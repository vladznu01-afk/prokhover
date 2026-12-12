import { useCallback, useEffect, useRef, useState } from 'react';
import type { Simulation } from './simulation';

export type Playback<State> = { simulation: Simulation<State>; index: number };

export function usePlayback<State>() {
  const [playback, setPlayback] = useState<Playback<State>>();
  const request = useRef(0);

  useEffect(() => () => cancelAnimationFrame(request.current), []);

  const clear = useCallback(() => {
    cancelAnimationFrame(request.current);
    setPlayback(undefined);
  }, []);

  const play = useCallback((simulation: Simulation<State>, speed = 1) => {
    cancelAnimationFrame(request.current);
    const last = simulation.frames.length - 1;
    if (last === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlayback({ simulation, index: last });
      return;
    }
    const start = performance.now();
    setPlayback({ simulation, index: 0 });

    function render(now: number) {
      const elapsedSeconds = (now - start) / 1000 * speed;
      const index = Math.min(last, Math.floor(elapsedSeconds / simulation.stepSeconds));
      setPlayback({ simulation, index });
      if (index < last) request.current = requestAnimationFrame(render);
    }

    request.current = requestAnimationFrame(render);
  }, []);

  return { playback, play, clear };
}
