import { createRoot } from 'react-dom/client';
import { LeverDemo, LeverExperiment } from './lever';
import { CraneDemo, CraneExperiment } from './crane';
import { BicycleDemo, BicycleExperiment } from './bicycle';
import { ClockDemo, ClockExperiment } from './timepieces';
import { RollingDemo, RollingExperiment } from './rolling';
import { TextileDemo, TextileExperiment } from './textile';
import { FlywheelDemo, FlywheelExperiment } from './rotors';
import { EnergyDemo, EnergyExperiment } from './perpetual';
import './laboratory.css';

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
