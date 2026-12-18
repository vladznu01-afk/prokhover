import { createRoot } from 'react-dom/client';
import type { ComponentType } from 'react';
import type { Challenge, LabProps } from './challenge';
import type { Copy } from './format';
import './laboratory.css';

type Experiment = { Lab: ComponentType<LabProps> };

// One asynchronous entry per experiment, grouped by discipline.
const modules = import.meta.glob<Experiment>('./experiments/*/*/index.tsx');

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

async function mount(playground: HTMLElement) {
  const topic = playground.dataset.laboratoryTopic;
  const entry = Object.keys(modules).find(path => path.endsWith('/' + topic + '/index.tsx'));
  const template = playground.querySelector<HTMLTemplateElement>('[data-laboratory-copy]');
  const tasks = playground.querySelector<HTMLTemplateElement>('[data-laboratory-challenges]');
  const lab = playground.querySelector('[data-laboratory-mount]');
  if (!entry || !template || !tasks || !lab) throw new Error('Incomplete laboratory: ' + topic);

  const copy = labels(template.content);
  const challenges = Array.from(tasks.content.querySelectorAll<HTMLElement>('[data-id]'), readChallenge);
  const { Lab } = await modules[entry]();
  const demo = playground.querySelector('[data-laboratory-demo]');
  if (demo) createRoot(demo, { identifierPrefix: 'demo-' }).render(<Lab demo copy={copy} challenges={challenges} />);
  createRoot(lab).render(<Lab copy={copy} challenges={challenges} />);
}

const playground = document.querySelector<HTMLElement>('[data-laboratory-topic]');
if (playground) void mount(playground);
