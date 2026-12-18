import { timedRun } from '../../../physics/simulation';
import type { LabProps } from '../../../challenge';
import { MechanicsLab } from '../../../mechanics-lab';
import { sewingDefaults, stitching } from './model';
import { SewingScene } from './sewing-scene';

export function Lab({ copy, challenges, demo }: LabProps) {
  return <MechanicsLab demo={demo} challenges={challenges} copy={copy} defaults={sewingDefaults}
    controls={[
      { key: 'stitchLength', min: 2, max: 6, step: 0.5, unit: 'mm' },
      { key: 'stitchesPerMinute', min: 30, max: 120, step: 10, unit: 'perMinute' },
    ]}
    simulate={settings => timedRun(7 * 60 / settings.stitchesPerMinute)}
    scene={(settings, time, labels) => (
      <SewingScene copy={labels} cycles={(time ?? 0) * settings.stitchesPerMinute / 60} length={settings.stitchLength} />
    )}
    metrics={settings => {
      const result = stitching(settings);
      return [
        { key: 'density', value: result.density, unit: 'stitches' },
        { key: 'feed', value: result.feed, unit: 'feedUnit' },
      ];
    }} />;
}
