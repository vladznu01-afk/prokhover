import { useState, type ReactNode } from 'react';
import { measure, type Copy } from './format';
import type { Simulation } from './physics/simulation';
import { usePlayback, type Playback } from './physics/use-playback';
import type { Challenge } from './challenge';
import { ChallengePrompt, ChallengeFeedback, type Trial } from './challenge-panel';

type Controls<Settings> = readonly {
  key: keyof Settings & string;
  min: number;
  max: number;
  step: number;
  unit: string;
}[];

type Metric = { key: string; value: number | undefined; unit?: string };

export function MechanicsLab<Settings extends Record<string, number>, State>({
  copy: common, defaults, guidedDefaults = defaults, controls, simulate, scene, metrics, challenges, speed = 1, details,
}: {
  copy: Copy;
  defaults: Settings;
  guidedDefaults?: Settings;
  controls: Controls<Settings>;
  challenges: Challenge[];
  simulate: (settings: Settings, guided: boolean) => Simulation<State>;
  speed?: number;
  scene: (settings: Settings, frame: State | undefined, copy: Copy, playback: Playback<State> | undefined) => ReactNode;
  metrics: (settings: Settings, frame: State | undefined) => Metric[];
  details?: (settings: Settings, frame: State | undefined) => ReactNode;
}) {
  const [guided, setGuided] = useState(true);
  const [taskIndex, setTaskIndex] = useState(0);
  const challenge = challenges[taskIndex];
  const copy = guided ? { ...common, ...challenge.labels } : common;
  const [previous, setPrevious] = useState<Trial>();
  const [inputs, setInputs] = useState(guidedDefaults);
  const { playback, play, clear } = usePlayback<State>();
  const frame = playback?.simulation.frames[playback.index];
  const finished = playback && playback.index === playback.simulation.frames.length - 1;
  const readings = metrics(inputs, frame);
  const goal = readings.find(item => item.key === challenge.metric);
  const control = controls.find(item => item.key === challenge.control);
  if (!goal || !control) throw new Error(`Invalid challenge: ${challenge.control} → ${challenge.metric}`);
  const goalUnit = goal.unit ? copy[goal.unit] : '';
  const trial = guided && finished && goal.value !== undefined
    ? { prediction: measure(inputs[control.key], copy[control.unit]), value: goal.value }
    : undefined;

  function setValue(key: keyof Settings, value: number) {
    if (trial) setPrevious(trial);
    clear();
    setInputs(previous => ({ ...previous, [key]: value }));
  }

  function reset(mode: boolean) {
    clear();
    setInputs(mode ? guidedDefaults : defaults);
    setPrevious(undefined);
  }

  function switchMode(mode: boolean) {
    if (mode === guided) return;
    reset(mode);
    setGuided(mode);
  }

  return (
    <div data-react-experiment data-task={guided ? challenge.id : undefined}>
      <div className="lever-actions lab-modes">
        {[true, false].map(mode => (
          <button type="button" key={String(mode)} aria-pressed={mode === guided}
                  onClick={() => switchMode(mode)}>
            {mode ? copy.guided : copy.free}
          </button>
        ))}
      </div>
      {guided && challenges.length > 1 && <label className="lab-task-picker">
        {common.task}
        <select value={taskIndex} onChange={event => {
          reset(true);
          setTaskIndex(Number(event.currentTarget.value));
        }}>
          {challenges.map((task, index) => <option key={task.id} value={index}>
            {index + 1}. {task.labels.title}
          </option>)}
        </select>
      </label>}
      {!guided && <p className="lab-intro">{copy.instructions}</p>}
      {guided && copy.context && <p className="lab-intro">{copy.context}</p>}
      <div className="lever-lab-layout">
        {scene(inputs, frame, copy, playback)}
        <div className="lever-controls">
          {guided && <ChallengePrompt copy={copy} goal={challenge} unit={goalUnit} />}
          {(guided ? [control] : controls).map(({ key, min, max, step, unit }) => (
            <label key={key} className="lever-control">
              <span>{guided && <small>{copy.prediction}</small>}{copy[key]}</span>
              <output>{measure(inputs[key], copy[unit])}</output>
              <input type="range" min={min} max={max} step={step} value={inputs[key]}
                     aria-label={copy[key]} aria-valuetext={measure(inputs[key], copy[unit])}
                     onChange={event => setValue(key, event.currentTarget.valueAsNumber)} />
            </label>
          ))}
          <div className="lever-actions">
            <button type="button" className="lever-primary" onClick={() => play(simulate(inputs, guided), speed)}>
              {guided ? copy.checkPrediction : copy.run}
            </button>
            <button type="button" onClick={() => reset(guided)}>{copy.reset}</button>
          </div>
          {guided && <ChallengeFeedback copy={copy} goal={challenge} unit={goalUnit}
                                       trial={trial} previous={previous} running={!!playback && !finished} />}
        </div>
      </div>
      {(!guided || finished) && <>
        <dl className="lever-metrics">
          {readings.map(({ key, value, unit }) => (
            <div key={key}><dt>{copy[key]}</dt><dd>{value === undefined ? '—' : unit ? measure(value, copy[unit]) : value}</dd></div>
          ))}
        </dl>
        {details?.(inputs, frame)}
      </>}
      {copy.assumptions && <p className="lever-assumptions">{copy.assumptions}</p>}
    </div>
  );
}

export function DemoCard({ title, children }: { title: string; children: ReactNode }) {
  return <section className="lever-comparison"><h3>{title}</h3>{children}</section>;
}
