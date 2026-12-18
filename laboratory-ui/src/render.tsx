import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import type { ComponentType } from 'react';
import type { Challenge, LabProps } from './challenge';
import type { Copy } from './format';

export type Experiment = { Lab: ComponentType<LabProps> };

function labels(root: ParentNode): Copy {
  return Object.fromEntries(Array.from(root.querySelectorAll<HTMLElement>('[data-label]'), element =>
    [element.dataset.label, element.textContent ?? ''],
  ));
}

function readChallenge(element: HTMLElement): Challenge {
  const { id, control, metric, target, tolerance, maximum, firstAboveStep } = element.dataset;
  if (!id || !control || !metric || !target) throw new Error('Incomplete challenge metadata');
  return {
    id, control, metric, target: Number(target), labels: labels(element),
    tolerance: Number(tolerance), maximum: maximum === 'true',
    firstAboveStep: firstAboveStep ? Number(firstAboveStep) : undefined,
  };
}

export function mount(playground: HTMLElement, { Lab }: Experiment) {
  const template = playground.querySelector<HTMLTemplateElement>('[data-laboratory-copy]');
  const tasks = playground.querySelector<HTMLTemplateElement>('[data-laboratory-challenges]');
  const lab = playground.querySelector('[data-laboratory-mount]');
  if (!template || !tasks || !lab) throw new Error('Incomplete laboratory: ' + playground.dataset.laboratoryTopic);

  const copy = labels(template.content);
  const challenges = Array.from(tasks.content.querySelectorAll<HTMLElement>('[data-id]'), readChallenge);
  const demo = playground.querySelector('[data-laboratory-demo]');
  const render = () => {
    if (demo) createRoot(demo, { identifierPrefix: 'demo-' }).render(<Lab demo copy={copy} challenges={challenges} />);
    createRoot(lab).render(<Lab copy={copy} challenges={challenges} />);
  };

  // The initial anchor scroll can be clamped by the short server-rendered placeholders.
  const target = playground.querySelector<HTMLElement>('.lab-lesson:target');
  if (target) {
    const { top, bottom } = target.getBoundingClientRect();
    if (bottom > 0 && top < window.innerHeight) {
      flushSync(render);
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      return;
    }
  }
  render();
}
