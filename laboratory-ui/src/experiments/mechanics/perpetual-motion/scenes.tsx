import type { Copy } from '../../../format';
import { defaults, outcomes, spin } from './model';

const style = { display: 'block', maxWidth: 620, margin: 'auto' };

export function Rotors({ frame, copy }: { frame: ReturnType<typeof spin>['frames'][number]; copy: Copy }) {
  return <svg viewBox="0 0 440 300" width="100%" role="img" aria-label={copy.animation}
      style={style} fontFamily="system-ui,sans-serif" fontSize="19" textAnchor="middle" fill="#163a3c">
    <rect width="440" height="300" rx="18" fill="#eff6f4"/>
    {(['free', 'loaded'] as const).map((key, index) => {
      const energy = index ? frame.stored : 100;
      return <g key={key} transform={`translate(${110 + index * 220} 130)`}>
        <text y="-93" fontWeight="600">{copy[key]}</text>
        <g transform={`rotate(${frame[key]})`}>
          <circle r="69" fill="white" stroke="#226b63" strokeWidth="13"/>
          <path d="M0-68V68M-68 0H68M-48-48L48 48M48-48L-48 48" stroke="#226b63" strokeWidth="9"/>
          <circle r="16"/><circle r="6" fill="white"/>
          <circle cy="-69" r="10" fill="#ffb63c" stroke="#6b4114" strokeWidth="3"/>
        </g>
        <rect x="-80" y="95" width="160" height="12" rx="5" fill="#d2e3e1"/>
        <rect x="-80" y="95" width={1.6 * energy} height="12" rx="5" fill="#14735e"/>
        <text y="141">{energy.toFixed(1)} {copy.joule}</text>
      </g>;
    })}
  </svg>;
}

type Settings = typeof defaults;

export function EnergyBars({ settings, control, copy }: {
  settings: Settings; control?: keyof Settings; copy: Copy;
}) {
  const { lift, work, rejected, temperature } = outcomes(settings);
  const rows = control === 'lamp' ? [[copy.lift, lift], [copy.lamp, settings.lamp]] as const
    : control === 'sink' ? [[copy.work, work], [copy.rejected, rejected]] as const
    : [[copy.start, 320], [copy.temperature, temperature]] as const;
  const unit = control === 'steps' ? copy.kelvin : copy.joule;
  const scale = 320 / (control === 'steps' ? 320 : 100);
  return <svg viewBox="0 0 380 205" width="100%" role="img" style={style}
      aria-label={rows.map(([label, amount]) => `${label} ${amount} ${unit}`).join(', ')}
      fontFamily="system-ui,sans-serif" fontSize="21" fill="#163a3c">
    <rect width="380" height="205" rx="16" fill="#eff6f4"/>
    {rows.map(([label, amount], i) => <g key={label} transform={`translate(30 ${44 + 86 * i})`}>
      <text>{label}</text><text x="320" textAnchor="end" fontWeight="650">{amount} {unit}</text>
      <rect y="16" width="320" height="25" rx="4" fill="#d7e5e3"/>
      <rect y="16" width={amount * scale} height="25" rx="4" fill={i ? '#327ba7' : '#14735e'}/>
    </g>)}
  </svg>;
}
