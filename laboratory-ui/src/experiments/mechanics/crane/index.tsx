import { CraneScene } from './crane-scene';
import { craneMoment, simulateCrane, standardCrane, startReach, travelTime } from './model';
import type { Copy } from '../../../format';
import { MechanicsLab } from '../../../mechanics-lab';
import type { LabProps } from '../../../challenge';
import { useVisibleLoop } from '../../../use-visible-loop';

const floorLength = 152 / 14;
const raisedLength = 5.2;
const destination = standardCrane.targetReach;
const demoDuration = 7200;

function transition(time: number, start: number, end: number) {
  const part = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return part * part * (3 - 2 * part);
}

export function Demo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(demoDuration, 4450);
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
    </div>
  );
}

const controls = [
  { key: 'mass', min: 0.5, max: 5, step: 0.5, unit: 'tonne' },
  { key: 'targetReach', min: 10, max: 25, step: 1, unit: 'metre' },
  { key: 'cableLength', min: 4, max: 10, step: 0.5, unit: 'metre' },
  { key: 'trolleyAcceleration', min: 0.6, max: 2.4, step: 0.2, unit: 'acceleration' },
] as const;

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab copy={copy} defaults={standardCrane} controls={controls} challenges={challenges}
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
