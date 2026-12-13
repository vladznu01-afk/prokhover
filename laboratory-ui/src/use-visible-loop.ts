import { useEffect, useRef, useState } from 'react';

// Continuous mechanisms keep their angle. Finite demonstrations hold the final
// frame until the reader replays them. Existing repeating scenes wrap at duration.
export function useVisibleLoop(duration: number | null, stillFrame: number, once = false) {
  const panel = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [time, setTime] = useState(paused ? stillFrame : 0);
  const elapsed = useRef(time);
  const [slow, setSlow] = useState(false);
  const [replay, setReplay] = useState(0);
  const ended = once && duration !== null && time >= duration;

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setTime(stillFrame);
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let previous = 0;

    function animate(now: number) {
      if (previous) elapsed.current += (now - previous) * (slow ? .5 : 1);
      previous = now;
      if (once && duration !== null && elapsed.current >= duration) {
        setTime(duration);
        return;
      }
      setTime(duration === null ? elapsed.current : elapsed.current % duration);
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!paused && visible && !document.hidden) frame = requestAnimationFrame(animate);
    }

    function respectPreference() {
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        elapsed.current = stillFrame;
        setTime(stillFrame);
      }
      setPaused(reduced.matches);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', respectPreference);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', respectPreference);
    };
  }, [duration, stillFrame, once, paused, slow, replay]);

  function restart() {
    elapsed.current = 0;
    setTime(0);
    setPaused(false);
    setReplay(value => value + 1);
  }

  return { panel, time, paused, slow, ended, restart,
    toggle: () => setPaused(value => !value), toggleSpeed: () => setSlow(value => !value) };
}
