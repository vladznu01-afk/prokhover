import { assess, type Challenge } from './challenge';
import { measure, type Copy } from './format';

export type Trial = { prediction: string; value: number; text?: string };

type Props = { copy: Copy; goal: Challenge; unit: string };

export function ChallengeFeedback({ copy, goal, unit, trial, previous, running }: Props & {
  trial?: Trial;
  previous?: Trial;
  running: boolean;
}) {
  const result = trial && assess(goal, trial.value);
  return (
    <div className="lab-challenge">
      {previous && result !== 'solved' && <dl><div><dt>{copy.previous}</dt>
        <dd>{previous.prediction} → {previous.text ?? measure(previous.value, unit)}</dd></div></dl>}
      <div role="status" aria-atomic="true">
        {running && copy.running}
        {trial && result && <div className="lab-feedback" data-result={result}>
          <strong>{trial.text ?? (copy[result] + ' · ' + measure(trial.value, unit))}</strong>
          <p>{result === 'solved' ? copy.explanation : copy[result + 'Hint'] ?? copy.hint}</p>
        </div>}
      </div>
    </div>
  );
}
