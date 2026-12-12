import { assess, type Challenge } from './challenge';
import { measure, type Copy } from './format';

export type Trial = { prediction: string; value: number };

type Props = { copy: Copy; goal: Challenge; unit: string };

export function ChallengePrompt({ copy, goal, unit }: Props) {
  const target = measure(goal.target, unit);
  return (
    <div className="lab-challenge">
      <p>{copy.question.replace('{target}', target)}</p>
      {copy.targetDescription ? <div className="lab-setup">{copy.targetDescription}</div> : <dl>
        <div><dt>{copy.goal} · {copy[goal.metric]}</dt><dd>{goal.maximum && '≤ '}{target}
          {!!goal.tolerance && <> ± {measure(goal.tolerance, unit)}</>}</dd></div>
      </dl>}
    </div>
  );
}

export function ChallengeFeedback({ copy, goal, unit, trial, previous, running }: Props & {
  trial?: Trial;
  previous?: Trial;
  running: boolean;
}) {
  const result = trial && assess(goal, trial.value);
  return (
    <div className="lab-challenge">
      {trial && copy.readingGuide && <details className="lab-reading">
        <summary>{copy.readingGuide}</summary>
        <p>{copy.readingHelp}</p>
      </details>}
      {previous && <dl><div><dt>{copy.previous}</dt>
        <dd>{previous.prediction} → {measure(previous.value, unit)}</dd></div></dl>}
      <div role="status" aria-atomic="true">
        {running && copy.running}
        {trial && result && <div className="lab-feedback" data-result={result}>
          <strong>{copy[result]} · {trial.prediction} → {measure(trial.value, unit)}</strong>
          <p>{result === 'solved' ? copy.explanation : copy[result + 'Hint'] ?? copy.hint}</p>
        </div>}
      </div>
    </div>
  );
}
