import { CraneScene } from './crane-scene';
import { craneMoment, simulateCrane, standardCrane, startReach, travelTime } from './model';
import { MechanicsLab } from '../../../mechanics-lab';
import type { LabProps } from '../../../challenge';

const controls = [
  { key: 'mass', min: 0.5, max: 5, step: 0.5, unit: 'tonne' },
  { key: 'targetReach', min: 10, max: 25, step: 1, unit: 'metre' },
  { key: 'cableLength', min: 4, max: 10, step: 0.5, unit: 'metre' },
  { key: 'trolleyAcceleration', min: 0.6, max: 2.4, step: 0.2, unit: 'acceleration' },
] as const;

export function Lab({ copy, challenges, demo }: LabProps) {
  return <MechanicsLab demo={demo} copy={copy} defaults={standardCrane} controls={controls} challenges={challenges}
    simulate={simulateCrane} speed={1.4}
    scene={(inputs, frame) => <CraneScene copy={copy} reach={frame?.reach ?? startReach}
      cableLength={inputs.cableLength} angle={frame?.rotation.angle ?? 0} showPlumb />}
    metrics={(inputs, frame) => [
      { key: 'travelTime', value: travelTime(inputs), unit: 'second' },
      { key: 'targetMoment', value: craneMoment(inputs.mass, inputs.targetReach), unit: 'torque' },
      { key: 'sway', value: frame?.peakSway, unit: 'degree' },
    ]}
    details={(_, frame) => <p className="lever-result" role="status">{frame ? copy[frame.phase] : copy.ready}</p>} />;
}
