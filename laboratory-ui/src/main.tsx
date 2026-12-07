import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LeverScene, type Copy } from './lever-scene';
import { leverMotion, standardLever, verticalTravelCm, type LeverInputs } from './lever-model';
import './laboratory.css';

const numberFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });

function measure(value: number, unit: string) {
  return `${numberFormat.format(value)}\u00a0${unit}`;
}

function useLeverPlayback() {
  const [angle, setAngle] = useState(0);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const play = useCallback((targetAngle: number, duration: number) => {
    cancelAnimationFrame(frame.current);
    if (!targetAngle || !duration || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAngle(targetAngle);
      return;
    }
    setAngle(0);
    const start = performance.now();

    function animate(now: number) {
      const elapsed = Math.min(1, (now - start) / duration);
      setAngle(targetAngle * elapsed ** 2);
      if (elapsed < 1) frame.current = requestAnimationFrame(animate);
    }

    frame.current = requestAnimationFrame(animate);
  }, []);

  return { angle, play };
}

const comparisonArms = [0.5, 1];
const maxComparisonForce = leverMotion({ ...standardLever, effortArm: comparisonArms[0] }).balanceForce;
const comparisonLiftCm = 16;
const comparisonAngle = Math.asin(comparisonLiftCm / (100 * standardLever.loadArm)) * 180 / Math.PI;
const maxComparisonTravel = verticalTravelCm(comparisonArms[1], comparisonAngle);

function LeverDemo({ copy }: { copy: Copy }) {
  const panel = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setAngle(comparisonAngle);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const threshold = 0.25;
    let visible = false;
    let frame = 0;

    function updatePlayback() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        setAngle(comparisonAngle);
        return;
      }
      if (!visible) return;

      const start = performance.now();

      function animate(now: number) {
        // Rise, hold for comparison, return, then briefly rest at horizontal.
        const position = (now - start) % 4400;
        const progress = Math.max(0, Math.min(1, position / 950, (3950 - position) / 950));
        setAngle(comparisonAngle * progress ** 2 * (3 - 2 * progress));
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
  }, []);

  return (
    <div className="lever-demo" ref={panel}>
      {comparisonArms.map(effortArm => {
        const inputs = { ...standardLever, effortArm };
        const { balanceForce } = leverMotion(inputs);
        const travel = verticalTravelCm(effortArm, angle);
        const fullTravel = verticalTravelCm(effortArm, comparisonAngle);
        const distance = measure(effortArm, copy.metre);
        const title = copy.pushAt.replace('{distance}', distance);

        return (
          <section className="lever-comparison" key={effortArm}>
            <h3>{title}</h3>
            <LeverScene inputs={{ ...inputs, appliedForce: balanceForce }} angle={angle} copy={copy}
                        showTravel showLegend={false} />
            <dl className="lever-comparison-metrics">
              <div>
                <dt>{copy.needed}</dt><dd>{measure(balanceForce, copy.newton)}</dd>
                <span aria-hidden="true" className="lever-meter">
                  <span style={{ width: `${100 * balanceForce / maxComparisonForce}%` }} />
                </span>
              </div>
              <div>
                <dt>{copy.travel}</dt><dd>{measure(Math.round(fullTravel), copy.centimetre)}</dd>
                <span aria-hidden="true" className="lever-meter lever-meter-travel">
                  <span style={{ width: `${100 * travel / maxComparisonTravel}%` }} />
                </span>
              </div>
            </dl>
          </section>
        );
      })}
    </div>
  );
}

const controls = [
  { key: 'loadWeight', min: 20, max: 200, step: 5, unit: 'newton' },
  { key: 'loadArm', min: 0.25, max: 1.5, step: 0.05, unit: 'metre' },
  { key: 'effortArm', min: 0.25, max: 1.5, step: 0.05, unit: 'metre' },
  { key: 'appliedForce', min: 0, max: 250, step: 5, unit: 'newton' },
] as const;

function LeverExperiment({ copy }: { copy: Copy }) {
  const [inputs, setInputs] = useState(standardLever);
  const { angle, play } = useLeverPlayback();
  const motion = leverMotion(inputs);

  function update(key: keyof LeverInputs, value: number) {
    play(0, 0);
    setInputs(previous => ({ ...previous, [key]: value }));
  }

  function reset() {
    play(0, 0);
    setInputs(standardLever);
  }

  return (
    <div className="lever-lab" data-react-experiment>
      <div className="lever-lab-layout">
        <LeverScene inputs={inputs} angle={angle} copy={copy} />
        <div className="lever-controls">
          {controls.map(({ key, min, max, step, unit }) => (
            <label key={key} className="lever-control">
              <span>{copy[key]}</span>
              <output>{measure(inputs[key], copy[unit])}</output>
              <input type="range" min={min} max={max} step={step} value={inputs[key]}
                     aria-label={copy[key]} aria-valuetext={measure(inputs[key], copy[unit])}
                     onChange={event => update(key, event.currentTarget.valueAsNumber)} />
            </label>
          ))}
        </div>
      </div>
      <div className="lever-actions">
        <button type="button" className="lever-primary" onClick={() => play(motion.angle, motion.duration)}>{copy.run}</button>
        <button type="button" onClick={reset}>{copy.reset}</button>
      </div>
      <dl className="lever-metrics">
        <div><dt>{copy.loadTorque}</dt><dd>{measure(motion.loadTorque, copy.torque)}</dd></div>
        <div><dt>{copy.effortTorque}</dt><dd>{measure(motion.effortTorque, copy.torque)}</dd></div>
        <div><dt>{copy.needed}</dt><dd>{measure(motion.balanceForce, copy.newton)}</dd></div>
      </dl>
      <p className="lever-result" role="status">{copy[motion.outcome]}</p>
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}

const template = document.querySelector<HTMLTemplateElement>('#lever-copy');
const demo = document.getElementById('lever-demo');
const lab = document.getElementById('mechanics-lab');
if (template && demo && lab) {
  const copy = Object.fromEntries(Array.from(template.content.querySelectorAll<HTMLElement>('[data-label]'), label =>
    [label.dataset.label, label.textContent ?? ''],
  ));
  createRoot(demo).render(<LeverDemo copy={copy} />);
  createRoot(lab).render(<LeverExperiment copy={copy} />);
}
