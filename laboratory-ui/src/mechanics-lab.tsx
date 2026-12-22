import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animation } from './animation';
import { measure, type Copy } from './format';
import type { Simulation } from './physics/simulation';
import { usePlayback, type Playback } from './physics/use-playback';
import { assess, type Challenge } from './challenge';
import { ChallengeFeedback, type Trial } from './challenge-panel';

type Controls<Settings> = readonly {
  key: keyof Settings & string;
  min: number;
  max: number;
  step: number;
  unit?: string;
}[];

type Metric = { key: string; value: number | undefined; unit?: string; text?: string };

type MechanicsProps<Settings, State> = {
  demo?: boolean;
  copy: Copy;
  defaults: Settings;
  controls: Controls<Settings>;
  challenges: Challenge[];
  simulate: (settings: Settings) => Simulation<State>;
  speed?: number;
  scene: (settings: Settings, frame: State | undefined, copy: Copy, playback: Playback<State> | undefined) => ReactNode;
  metrics: (settings: Settings, frame: State | undefined) => Metric[];
  details?: (settings: Settings, frame: State | undefined) => ReactNode;
};

type PredictionProps = {
  challenges: Challenge[];
  copy: Copy;
  prediction: (task: Challenge, attempted: boolean, solved: boolean) => ReactNode;
};

export function MechanicsLab<Settings extends Record<string, number>, State>(props: MechanicsProps<Settings, State> | PredictionProps) {
  if ('prediction' in props) return <PredictionLab {...props} />;
  return props.demo ? <Animation {...props} /> : <ChallengeLab {...props} />;
}

function ChallengeLab<Settings extends Record<string, number>, State>({
  copy: common, defaults, controls, simulate, scene, metrics, challenges, speed = 1, details,
}: MechanicsProps<Settings, State>) {
  const [taskIndex, setTaskIndex] = useState(0);
  const challenge = challenges[taskIndex];
  const copy = { ...common, ...challenge.labels };
  const [completed, setCompleted] = useState<Challenge>();
  const [pending, setPending] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [previous, setPrevious] = useState<Trial>();
  const [inputs, setInputs] = useState(defaults);
  const { playback, play, clear } = usePlayback<State>();
  const frame = playback?.simulation.frames[playback.index];
  const finished = playback && playback.index === playback.simulation.frames.length - 1;
  const readings = metrics(inputs, frame);
  const goal = readings.find(item => item.key === challenge.metric);
  const control = controls.find(item => item.key === challenge.control);
  if (!goal || !control) throw new Error(`Invalid challenge: ${challenge.control} → ${challenge.metric}`);
  const goalUnit = goal.unit ? copy[goal.unit] : '';
  const value = measure(inputs[control.key], control.unit ? copy[control.unit] : '');
  const trial = finished && goal.value !== undefined
    ? { prediction: value, value: goal.value, text: goal.text }
    : undefined;

  const solved = trial && assess(challenge, trial.value) === 'solved';
  const next = challenges[taskIndex + 1];

  // Wait for pointer release or a pause in keyboard input before testing an answer.
  useEffect(() => {
    if (!pending || dragging) return;
    const timer = window.setTimeout(() => {
      setPending(false);
      play(simulate(inputs), speed);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [pending, dragging, inputs, simulate, speed, play]);

  useEffect(() => {
    if (!solved || !next || dragging) return;
    const timer = window.setTimeout(() => {
      clear();
      setCompleted(challenge);
      setPrevious(undefined);
      if (next.control !== challenge.control) setInputs(defaults);
      setTaskIndex(taskIndex + 1);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [solved, next, dragging, clear, challenge, defaults, taskIndex]);

  function setValue(value: number) {
    if (trial) setPrevious(trial);
    clear();
    setCompleted(undefined);
    setInputs({ ...inputs, [challenge.control]: value });
    setPending(true);
  }

  function restart() {
    clear();
    setInputs(defaults);
    setPrevious(undefined);
    setTaskIndex(0);
  }

  const question = copy.question.replace('{target}', measure(challenge.target, goalUnit));
  return (
    <div data-react-experiment data-task={challenge.id}>
      <div aria-live="polite" aria-atomic="true">
        {challenges.length > 1 && <div className="lab-progress">
          {taskIndex + 1} / {challenges.length} · {copy.title}
        </div>}
        <p id="lab-question">{question}</p>
      </div>
      {copy.context && <p className="lab-context">{copy.context}</p>}
      <div className="lever-lab-layout">
        {scene(inputs, frame, copy, playback)}
        <div className="lever-controls">
          <label className="lever-control">
            <span>{copy[control.key]}</span>
            <output>{value}</output>
            <input type="range" min={control.min} max={control.max} step={control.step} value={inputs[control.key]}
                   aria-label={copy[control.key]} aria-valuetext={value} aria-describedby="lab-question"
                   onPointerDown={event => {
                     event.currentTarget.setPointerCapture(event.pointerId);
                     setDragging(true);
                   }}
                   onLostPointerCapture={() => setDragging(false)}
                   onChange={event => setValue(event.currentTarget.valueAsNumber)} />
          </label>
          {completed && <div className="lab-feedback" data-result="solved">
            <strong>✓ {completed.labels.title}</strong>
            <p>{completed.labels.explanation}</p>
          </div>}
          <ChallengeFeedback copy={copy} goal={challenge} unit={goalUnit}
                             trial={trial} previous={previous} running={!!playback && !finished} />
          {solved && !next && <div className="lever-actions">
            <button type="button" onClick={restart}>{copy.restart}</button>
          </div>}
        </div>
      </div>
      <section className="lab-reading" aria-label={copy.measurements}>
        <dl className="lever-metrics">
          {readings.map(({ key, value, unit, text }) => (
            <div key={key}><dt>{copy[key]}</dt><dd>{text ?? (value === undefined ? '—' : unit ? measure(value, copy[unit]) : value)}</dd></div>
          ))}
        </dl>
        {details?.(inputs, frame)}
        {copy.assumptions && <p className="lever-assumptions">{copy.assumptions}</p>}
      </section>
    </div>
  );
}

function PredictionLab({ challenges, copy, prediction }: PredictionProps) {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number>();
  const [previous, setPrevious] = useState('');
  const question = useRef<HTMLParagraphElement>(null);
  const buttons = useRef<HTMLDivElement>(null);
  const task = challenges[index];
  const solved = answer !== undefined && assess(task, answer) === 'solved';
  const last = index === challenges.length - 1;

  function advance(next: number, explanation: string) {
    // Keep keyboard users at the new question, without taking focus from a reader who moved away.
    if (buttons.current?.contains(document.activeElement)) {
      question.current?.focus({ preventScroll: true });
      question.current?.scrollIntoView({ block: 'nearest' });
    }
    setPrevious(explanation);
    setAnswer(undefined);
    setIndex(next);
  }

  useEffect(() => {
    if (!solved || last) return;
    const timer = window.setTimeout(() => advance(index + 1, task.labels.explanation), 3500);
    return () => window.clearTimeout(timer);
  }, [solved, last, index, task]);

  return <div data-react-experiment data-task={task.id}>
    <div aria-live="polite" aria-atomic="true">
      <div className="lab-progress">{index + 1} / {challenges.length} · {task.labels.title}</div>
      <p ref={question} tabIndex={-1} id="lab-question">{task.labels.question}</p>
    </div>
    <div className="lever-lab-layout">
      {prediction(task, answer !== undefined, solved)}
      <div ref={buttons} className="prediction-buttons" role="group" aria-labelledby="lab-question">
        {[1, 2, 3].map(n => <button key={n} type="button" aria-pressed={answer === n}
          aria-disabled={solved} onClick={() => { if (!solved) setAnswer(n); }}>
          {task.labels['option' + n]}
        </button>)}
        {solved && last && <button type="button" onClick={() => advance(0, '')}>{copy.restart}</button>}
      </div>
    </div>
    <div role="status" aria-atomic="true">
      {answer !== undefined
        ? <div className="lab-feedback" data-result={solved ? 'solved' : 'retry'}>
            <strong>{solved ? copy.result : copy.retry}</strong>
            <p>{solved ? task.labels.explanation : task.labels['hint' + answer] ?? task.labels.hint}</p>
          </div>
        : previous && <p className="lab-feedback" data-result="previous">{previous}</p>}
    </div>
  </div>;
}
