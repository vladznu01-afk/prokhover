import { useState, type ReactNode } from 'react';
import { measure, type Copy } from './format';
import type { Simulation } from './physics/simulation';
import { usePlayback } from './physics/use-playback';

type Controls<Settings> = {
  key: keyof Settings & string;
  min: number;
  max: number;
  step: number;
  unit: string;
}[];

type Metric = { key: string; value: number; unit: string };

export function MechanicsLab<Settings extends Record<string, number>, State>({
  copy, defaults, controls, simulate, scene, metrics,
}: {
  copy: Copy;
  defaults: Settings;
  controls: Controls<Settings>;
  simulate: (settings: Settings) => Simulation<State>;
  scene: (settings: Settings, frame: State | undefined, copy: Copy) => ReactNode;
  metrics: (settings: Settings, frame: State | undefined) => Metric[];
}) {
  const [inputs, setInputs] = useState(defaults);
  const { playback, play, clear } = usePlayback<State>();
  const frame = playback?.simulation.frames[playback.index];

  function setValue(key: keyof Settings, value: number) {
    clear();
    setInputs(previous => ({ ...previous, [key]: value }));
  }

  return (
    <div data-react-experiment>
      <div className="lever-lab-layout">
        {scene(inputs, frame, copy)}
        <div className="lever-controls">
          {controls.map(({ key, min, max, step, unit }) => (
            <label key={key} className="lever-control">
              <span>{copy[key]}</span><output>{measure(inputs[key], copy[unit])}</output>
              <input type="range" min={min} max={max} step={step} value={inputs[key]}
                     aria-label={copy[key]} aria-valuetext={measure(inputs[key], copy[unit])}
                     onChange={event => setValue(key, event.currentTarget.valueAsNumber)} />
            </label>
          ))}
        </div>
      </div>
      <div className="lever-actions">
        <button type="button" className="lever-primary" onClick={() => play(simulate(inputs))}>{copy.run}</button>
        <button type="button" onClick={() => { setInputs(defaults); clear(); }}>{copy.reset}</button>
      </div>
      <dl className="lever-metrics">
        {metrics(inputs, frame).map(({ key, value, unit }) => (
          <div key={key}><dt>{copy[key]}</dt><dd>{measure(value, copy[unit])}</dd></div>
        ))}
      </dl>
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}

export function DemoCard({ title, children }: { title: string; children: ReactNode }) {
  return <section className="lever-comparison"><h3>{title}</h3>{children}</section>;
}
