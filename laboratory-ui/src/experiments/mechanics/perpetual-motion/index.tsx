import type { LabProps } from '../../../challenge';
import { Animation } from '../../../animation';
import { MechanicsLab } from '../../../mechanics-lab';
import { spin } from './model';
import { Rotors, EnergyPath } from './scenes';

export function Lab({ copy, challenges, demo }: LabProps) {
  if (demo) return <Animation defaults={{}} copy={copy} simulate={spin}
    scene={(_, frame) => <Rotors frame={frame} copy={copy} />} />;
  return <MechanicsLab challenges={challenges} copy={copy}
    prediction={(task, attempted, solved) => <EnergyPath key={task.id} id={task.id} copy={copy}
      revealed={task.id === 'lift' ? solved : attempted} />} />;
}
