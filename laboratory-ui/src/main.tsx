import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LeverScene, type Copy } from './lever-scene';
import { leverMotion, limitAngle, standardLever, verticalTravelCm, type LeverInputs } from './lever-model';
import './laboratory.css';

const numberFormat = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });

function measure(value: number, unit: string) {
  return `${numberFormat.format(value)}\u00a0${unit}`;
}

function useLeverPlayback() {
  const [angle, setAngle] = useState(0);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function play(targetAngle: number, duration: number) {
    cancelAnimationFrame(frame.current);
    if (!targetAngle || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  }

  return { angle, play };
}

function LeverDemo({ copy }: { copy: Copy }) {
  const [effortArm, setEffortArm] = useState(0.5);
  const { angle, play } = useLeverPlayback();
  const inputs = { ...standardLever, effortArm };
  const { balanceForce } = leverMotion(inputs);
  const sceneInputs = { ...inputs, appliedForce: balanceForce };

  function show(arm: number) {
    setEffortArm(arm);
    play(limitAngle, 900);
  }

  return (
    <div className="lever-demo">
      <LeverScene inputs={sceneInputs} angle={angle} copy={copy} />
      <div className="lever-actions">
        <button type="button" aria-pressed={effortArm === 0.5} onClick={() => show(0.5)}>{copy.near}</button>
        <button type="button" aria-pressed={effortArm === 1} onClick={() => show(1)}>{copy.far}</button>
      </div>
      <dl className="lever-metrics" aria-live="polite">
        <div><dt>{copy.effortArm}</dt><dd>{measure(effortArm, copy.metre)}</dd></div>
        <div><dt>{copy.needed}</dt><dd>{measure(balanceForce, copy.newton)}</dd></div>
        <div><dt>{copy.travel}</dt><dd>{measure(Math.round(verticalTravelCm(effortArm, limitAngle) * 10) / 10, copy.centimetre)}</dd></div>
      </dl>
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
