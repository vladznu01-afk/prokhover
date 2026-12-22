import type { LabProps } from '../../../challenge';
import { Animation } from '../../../animation';
import { MechanicsLab } from '../../../mechanics-lab';
import { defaults, outcomes, spin, trial } from './model';
import { EnergyBars, Rotors } from './scenes';

export function Lab({ copy, challenges, demo }: LabProps) {
  if (demo) return <Animation defaults={defaults} copy={copy} simulate={spin}
    scene={(_, frame) => <Rotors frame={frame} copy={copy} />} />;

  return <MechanicsLab challenges={challenges} copy={copy} defaults={defaults}
    controls={[
      { key: 'lamp', min: 0, max: 40, step: 10, unit: 'joule' },
      { key: 'sink', min: 120, max: 480, step: 60, unit: 'kelvin' },
      { key: 'steps', min: 0, max: 5, step: 1 },
    ]}
    simulate={trial}
    scene={(inputs, _, labels, __, control) =>
      <EnergyBars settings={inputs} copy={labels} control={control} />}
    metrics={(inputs, _, control) => {
      const { lift, work, rejected, temperature } = outcomes(inputs);
      if (control === 'lamp') return [{ key: 'lift', value: lift, unit: 'joule' }];
      if (control === 'sink') return [
        { key: 'work', value: work, unit: 'joule' },
        { key: 'rejected', value: rejected, unit: 'joule' },
      ];
      return [{ key: 'temperature', value: temperature, unit: 'kelvin' }];
    }} />;
}
