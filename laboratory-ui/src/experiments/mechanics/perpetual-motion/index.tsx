import type { LabProps } from '../../../challenge';
import { MechanicsLab } from '../../../mechanics-lab';
import { defaults, simulateWater, waterLevels, waterCycle } from './model';

function Tank({ y, level, title }: { y: number; level: number; title: string }) {
  return <g transform={`translate(12 ${y})`}>
    <text x="0" y="0" fontWeight="bold">{title}</text>
    <rect y="12" width="194" height="70" fill="#efe6d2" />
    <rect y={82 - level * .64} width="194" height={level * .64} fill="#65acbf" />
    <path d="M0 10V82H194V10" fill="none" stroke="#435c54" strokeWidth="3" />
  </g>;
}

export function Lab({ copy, challenges, demo }: LabProps) {
  const light = [copy.off, copy.dim, copy.bright];
  const level = (upper: number) => upper === 100 ? copy.full : upper >= 80 ? copy.almost : upper >= 50 ? copy.partial : copy.low;
  return <MechanicsLab demo={demo} challenges={challenges} copy={copy} defaults={defaults}
    controls={[
      { key: 'lamp', min: 0, max: 2, step: 1, choices: ['off', 'dim', 'bright'] },
      { key: 'battery', min: 0, max: 2, step: 1, choices: ['disconnected', 'weak', 'strong'] },
    ]}
    simulate={demo ? waterCycle : simulateWater}
    scene={(inputs, frame) => {
      const { upper, lower } = frame ?? waterLevels(inputs);
      return <svg viewBox="0 0 330 230" width="100%" role="img" aria-label={copy.after + '. ' + level(upper)}
                  fontFamily="system-ui, sans-serif" fontSize="15" fill="#293d37">
        <Tank y={22} level={upper} title={copy.top} />
        <path d="M12 40H221" stroke="#245046" strokeWidth="2" strokeDasharray="5 4" />
        <text x="226" y="45" fontSize="13">{copy.start}</text>
        <Tank y={138} level={lower} title={copy.bottom} />
        <g transform="translate(268 117)" stroke="#785225" strokeWidth="2.5">
          {inputs.lamp > 0 && <circle r={inputs.lamp === 2 ? 46 : 32} fill="#ffdb67" opacity=".42" stroke="none" />}
          <path d="M-10 26C-10 14 -23 14 -23 -4A23 23 0 1 1 23 -4C23 14 10 14 10 26Z"
                fill={['#f5edda', '#ffd877', '#ffb522'][inputs.lamp]} />
          <path d="M-10 31H10M-8 36H8M-5 41H5M-4 25L-8 0L0 6L8 0L4 25" fill="none" />
        </g>
        <text x="268" y="190" textAnchor="middle">{light[inputs.lamp]}</text>
      </svg>;
    }}
    metrics={settings => {
      const { upper, lower } = waterLevels(settings);
      return [{ key: 'upper', value: upper, text: level(upper) },
              { key: 'lower', value: lower, text: lower ? copy.left : copy.empty }];
    }} />;
}
