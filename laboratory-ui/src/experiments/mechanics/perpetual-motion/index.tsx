import type { LabProps } from '../../../challenge';
import { measure } from '../../../format';
import { MechanicsLab } from '../../../mechanics-lab';
import { budget, drop, energyDefaults, losses, simulateEnergy } from './model';

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab challenges={challenges} copy={copy} defaults={energyDefaults}
    controls={[
      { key: 'lamp', min: 0, max: 60, step: 5, unit: 'joule' },
      { key: 'supply', min: 0, max: 60, step: 5, unit: 'joule' },
    ]}
    simulate={simulateEnergy}
    scene={settings => {
      const remaining = budget(settings).available;
      const total = drop + settings.supply;
      const rows = [
        [{ name: copy.drop, value: drop, kind: 'initial' }, { name: copy.supply, value: settings.supply, kind: 'work' }],
        [{ name: copy.available, value: remaining, kind: 'stored' }, { name: copy.lamp, value: settings.lamp, kind: 'lamp' },
          { name: copy.losses, value: losses, kind: 'heat' }],
      ];
      return <div className="energy-budget">
        {rows.map((row, i) => <div key={i}>
          <p><strong>{i ? copy.distribution : copy.sources}</strong> · {measure(total, copy.joule)}</p>
          <div className="energy-budget-bar" aria-hidden="true">
            {row.map(part => <span key={part.kind} data-energy-kind={part.kind} style={{ width: 100 * part.value / total + '%' }} />)}
          </div>
          <p className="energy-budget-key">{row.map(part =>
            <span key={part.kind}><i data-energy-kind={part.kind} aria-hidden="true" />{part.name} <strong>{measure(part.value, copy.joule)}</strong></span>)}</p>
        </div>)}
      </div>;
    }}
    metrics={settings => Object.entries(budget(settings)).map(([key, value]) => ({ key, value, unit: 'joule' }))} />;
}
