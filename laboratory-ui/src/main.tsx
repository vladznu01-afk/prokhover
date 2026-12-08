import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LeverScene } from './lever-scene';
import { CraneDemo, CraneExperiment } from './crane';
import { BicycleDemo, BicycleExperiment } from './bicycle';
import { ClockDemo, ClockExperiment } from './timepieces';
import { RollingDemo, RollingExperiment } from './rolling';
import { TextileDemo, TextileExperiment } from './textile';
import { FlywheelDemo, FlywheelExperiment } from './rotors';
import { EnergyDemo, EnergyExperiment } from './perpetual';
import { measure, type Copy } from './format';
import { useVisibleLoop } from './use-visible-loop';
import { leverForces, simulateLever, standardLever, verticalTravelCm, type LeverFrame, type LeverInputs } from './lever-model';
import { radiansPerDegree } from './physics/planar';
import { usePlayback } from './physics/use-playback';
import './laboratory.css';

const comparisonArms = [0.5, 1];
const maxComparisonForce = leverForces({ ...standardLever, effortArm: comparisonArms[0] }).balanceForce;
const comparisonLiftCm = 16;
const comparisonAngle = Math.asin(comparisonLiftCm / (100 * standardLever.loadArm)) * 180 / Math.PI;
const maxComparisonTravel = verticalTravelCm(comparisonArms[1], comparisonAngle);

function LeverDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(4400, 1200);
  // Rise, hold for comparison, return, then briefly rest at horizontal.
  const progress = Math.max(0, Math.min(1, time / 950, (3950 - time) / 950));
  const angle = comparisonAngle * progress ** 2 * (3 - 2 * progress);

  return (
    <div className="lever-demo" ref={panel}>
      {comparisonArms.map(effortArm => {
        const inputs = { ...standardLever, effortArm };
        const { balanceForce } = leverForces(inputs);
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
                <dt>{copy.travel}</dt><dd>{measure(Math.round(travel), copy.centimetre)} / {measure(Math.round(fullTravel), copy.centimetre)}</dd>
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
  const { playback, play, clear } = usePlayback<LeverFrame>();
  const forces = leverForces(inputs);
  const simulation = playback?.simulation;
  const frame = playback && simulation?.frames[playback.index];
  const extent = useMemo(() => {
    const points = simulation?.frames.map(state => state.stone.position) ?? [];
    return {
      minX: Math.min(0, ...points.map(point => point.x)),
      maxX: Math.max(0, ...points.map(point => point.x)),
      maxY: Math.max(0, ...points.map(point => point.y)),
    };
  }, [simulation]);
  const detached = frame?.phase === 'airborne' || frame?.phase === 'landed';
  const trail = detached && playback && simulation
    ? simulation.frames.slice(0, playback.index + 1)
      .filter((state, index) => state.launchSpeed > 0 && (index % 4 === 0 || index === playback.index))
      .map(state => state.stone.position)
    : [];
  const phaseLabel = frame?.phase === 'airborne' ? copy.airborne
    : frame?.phase === 'landed' ? copy.landed : copy[forces.outcome];

  function update(key: keyof LeverInputs, value: number) {
    clear();
    setInputs(previous => ({ ...previous, [key]: value }));
  }

  function run(settings: LeverInputs) {
    setInputs(settings);
    play(simulateLever(settings), 0.65);
  }

  function reset() {
    clear();
    setInputs(standardLever);
  }

  return (
    <div className="lever-lab" data-react-experiment>
      <div className="lever-lab-layout">
        <LeverScene inputs={inputs} angle={-(frame?.rotation.angle ?? 0) / radiansPerDegree} copy={copy}
                    flight={{ extent, stone: detached ? frame.stone.position : undefined, trail }} />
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
        <button type="button" className="lever-primary" onClick={() => run(inputs)}>{copy.run}</button>
        <button type="button" onClick={reset}>{copy.reset}</button>
      </div>
      <dl className="lever-metrics">
        <div><dt>{copy.loadTorque}</dt><dd>{measure(forces.loadTorque, copy.torque)}</dd></div>
        <div><dt>{copy.effortTorque}</dt><dd>{measure(forces.effortTorque, copy.torque)}</dd></div>
        <div><dt>{copy.needed}</dt><dd>{measure(forces.balanceForce, copy.newton)}</dd></div>
      </dl>
      <p className="lever-result" role="status">{phaseLabel}</p>
      {!!frame?.launchSpeed && <p className="lever-telemetry">
        {copy.launchSpeed} <strong>{measure(frame.launchSpeed, copy.speedUnit)}</strong>
      </p>}
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}

const experiments = {
  lever: { Demo: LeverDemo, Lab: LeverExperiment },
  crane: { Demo: CraneDemo, Lab: CraneExperiment },
  bicycle: { Demo: BicycleDemo, Lab: BicycleExperiment },
  timepieces: { Demo: ClockDemo, Lab: ClockExperiment },
  'gearbox-and-rolling-mill': { Demo: RollingDemo, Lab: RollingExperiment },
  'loom-and-sewing-machine': { Demo: TextileDemo, Lab: TextileExperiment },
  flywheel: { Demo: FlywheelDemo, Lab: FlywheelExperiment },
  'perpetual-motion': { Demo: EnergyDemo, Lab: EnergyExperiment },
};

const playground = document.querySelector<HTMLElement>('[data-laboratory-topic]');
const template = playground?.querySelector<HTMLTemplateElement>('[data-laboratory-copy]');
const demo = playground?.querySelector('[data-laboratory-demo]');
const lab = playground?.querySelector('[data-laboratory-mount]');
const topic = playground?.dataset.laboratoryTopic;
if (template && demo && lab && topic && Object.hasOwn(experiments, topic)) {
  const { Demo, Lab } = experiments[topic as keyof typeof experiments];
  const copy = Object.fromEntries(Array.from(template.content.querySelectorAll<HTMLElement>('[data-label]'), label =>
    [label.dataset.label, label.textContent ?? ''],
  ));
  createRoot(demo).render(<Demo copy={copy} />);
  createRoot(lab).render(<Lab copy={copy} />);
}
