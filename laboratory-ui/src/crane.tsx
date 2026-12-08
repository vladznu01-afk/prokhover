import { useState } from 'react';
import { CraneScene } from './crane-scene';
import { craneMoment, simulateCrane, standardCrane, startReach, type CraneFrame, type CraneInputs } from './crane-model';
import { measure, type Copy } from './format';
import { usePlayback } from './physics/use-playback';
import { useVisibleLoop } from './use-visible-loop';

const floorLength = 152 / 14;
const raisedLength = 5.2;
const destination = 22;
const demoDuration = 7200;

function transition(time: number, start: number, end: number) {
  const part = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return part * part * (3 - 2 * part);
}

export function CraneDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(demoDuration, 3450);
  const reach = startReach + (destination - startReach) * transition(time, 2000, 4350);
  const lift = transition(time, 450, 1800) - transition(time, 4550, 6100);
  const cableLength = floorLength - (floorLength - raisedLength) * lift;
  const phase = time < 2000 ? 'lifting' : time < 4550 ? 'carrying' : 'lowering';
  const opacity = transition(time, 0, 350) - transition(time, 6670, demoDuration);

  return (
    <div ref={panel} className="crane-demo">
      <div style={{ opacity }}>
        <CraneScene copy={copy} reach={reach} cableLength={cableLength} angle={0} showPads />
      </div>
      <ol className="crane-phases">
        {(['lifting', 'carrying', 'lowering'] as const).map(item => (
          <li key={item} aria-current={item === phase ? 'step' : undefined}>
            <strong>{copy[item]}</strong>
            <span>{copy[item + 'Detail']}</span>
          </li>
        ))}
      </ol>
      <figure className="crane-figure mechanics-detail crane-pulley">
        <figcaption>{copy.pulleyTitle}</figcaption>
        <svg viewBox="0 0 310 154" role="img" aria-label={copy.pulleyDiagram}>
          <path d="M56 23H254" stroke="#66776e" strokeWidth="8" strokeLinecap="round" />
          <circle cx="181" cy="96" r="26" fill="#d2a15a" stroke="#775330" strokeWidth="4" />
          <path d="M153 23v73a28 28 0 0 0 56 0V47h37" fill="none" stroke="#31594f" strokeWidth="5" strokeLinecap="round" />
          <path d="M181 96v28q0 11 8 11" fill="none" stroke="#775330" strokeWidth="4" />
          <path d="M134 117V72m-5 8 5-8 5 8m88 37V72m-5 8 5-8 5 8" stroke="#974d28" strokeWidth="3" fill="none" />
          <circle cx="249" cy="46" r="10" fill="#9ea99b" stroke="#55665a" strokeWidth="3" />
        </svg>
        <p>{copy.pulleyDetail}</p>
      </figure>
    </div>
  );
}

const controls = [
  { key: 'mass', min: 0.5, max: 5, step: 0.5, unit: 'tonne' },
  { key: 'targetReach', min: 10, max: 25, step: 1, unit: 'metre' },
  { key: 'cableLength', min: 4, max: 10, step: 0.5, unit: 'metre' },
  { key: 'trolleyAcceleration', min: 0.6, max: 2.4, step: 0.2, unit: 'acceleration' },
] as const;

export function CraneExperiment({ copy }: { copy: Copy }) {
  const [inputs, setInputs] = useState(standardCrane);
  const { playback, play, clear } = usePlayback<CraneFrame>();
  const frame = playback?.simulation.frames[playback.index];

  function update(key: keyof CraneInputs, value: number) {
    clear();
    setInputs(previous => ({ ...previous, [key]: value }));
  }

  function reset() {
    clear();
    setInputs(standardCrane);
  }

  return (
    <div className="crane-lab" data-react-experiment>
      <div className="lever-lab-layout">
        <CraneScene copy={copy} reach={frame?.reach ?? startReach} cableLength={inputs.cableLength}
                    angle={frame?.rotation.angle ?? 0} showPlumb />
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
        <button type="button" className="lever-primary" onClick={() => play(simulateCrane(inputs), 1.4)}>{copy.run}</button>
        <button type="button" onClick={reset}>{copy.reset}</button>
      </div>
      <dl className="lever-metrics">
        <div><dt>{copy.actualReach}</dt><dd>{measure(frame?.reach ?? startReach, copy.metre)}</dd></div>
        <div><dt>{copy.targetMoment}</dt><dd>{measure(craneMoment(inputs.mass, inputs.targetReach), copy.torque)}</dd></div>
        <div><dt>{copy.sway}</dt><dd>{frame ? measure(frame.peakSway, '°') : '—'}</dd></div>
      </dl>
      <p className="lever-result" role="status">{frame ? copy[frame.phase] : copy.ready}</p>
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}
