import { useEffect, useRef, useState } from 'react';

export function useVisibleLoop(duration: number | null, stillFrame: number) {
  const panel = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setTime(stillFrame);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const threshold = 0.25;
    let visible = false;
    let frame = 0;
    let elapsed = 0;

    function updatePlayback() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        setTime(stillFrame);
        return;
      }
      if (!visible) return;

      const start = performance.now() - (duration === null ? elapsed : 0);

      function animate(now: number) {
        elapsed = Math.max(0, now - start);
        setTime(duration === null ? elapsed : elapsed % duration);
        frame = requestAnimationFrame(animate);
      }

      frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= threshold;
      updatePlayback();
    }, { threshold });
    observer.observe(element);
    reducedMotion.addEventListener('change', updatePlayback);
    updatePlayback();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reducedMotion.removeEventListener('change', updatePlayback);
    };
  }, [duration, stillFrame]);

  return { panel, time };
}
