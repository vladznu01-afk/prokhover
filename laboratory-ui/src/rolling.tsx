import { useId } from 'react';
import { type Copy } from './format';
import { MechanicsLab } from './mechanics-lab';
import { rollingDefaults, rollingMill, timedRun } from './mechanics-models';
import { ToothedWheel } from './toothed-wheel';
import { useVisibleLoop } from './use-visible-loop';

function RollingScene({ copy, settings, time }: { copy: Copy; settings: typeof rollingDefaults; time: number }) {
  const { turns, lengthRatio } = rollingMill(settings);
  const id = useId();
  const thickness = settings.thickness * 3;
  const drive = settings.driveTeeth * 1.15;
  const driven = settings.drivenTeeth * 1.15;
  const rollerAngle = time * turns * 190;
  const strip = `M340 114h136l32 ${12 - thickness / 2}H658v${thickness}H508L476 138H340Z`;

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 690 250" role="img" aria-label={copy.diagram}>
        <defs><clipPath id={id}><path d={strip} /></clipPath></defs>
        <rect x="22" y="36" width="275" height="180" rx="8" fill="#ede5d0" stroke="#af9f80" />
        <path d="M37 126H284" stroke="#8c8875" strokeWidth="5" strokeDasharray="5 6" />
        <g transform={`translate(97 126) rotate(${time * 225})`} data-rolling-drive>
          <ToothedWheel radius={drive} teeth={settings.driveTeeth} fill="#d2a15a" />
        </g>
        <g transform={`translate(${97 + drive + driven - 3} 126) rotate(${-time * 225 * turns})`} data-rolling-driven>
          <ToothedWheel radius={driven} teeth={settings.drivenTeeth} fill="#8fa398" />
        </g>
        <path d="M297 126h34m-8-7 8 7-8 7" stroke="#587363" strokeWidth="3" fill="none" />
        <rect x="475" y="29" width="67" height="194" rx="4" fill="#c6c6af" stroke="#617168" strokeWidth="3" />
        <path d={strip} fill="#d68954" stroke="#975632" strokeWidth="2" data-rolled-strip={settings.thickness} />
        <g clipPath={`url(#${id})`} stroke="#fff1cd" strokeWidth="2.4" strokeDasharray="5 11">
          <path d="M340 126H508" strokeDashoffset={-time * 20} />
          <path d="M508 126H658" strokeDashoffset={-time * 20 * lengthRatio} />
        </g>
        {[-1, 1].map(side => (
          <g key={side} transform={`translate(509 ${126 + side * (43 + thickness / 2)}) rotate(${side * rollerAngle})`}>
            <circle r="43" fill="#829589" stroke="#445a51" strokeWidth="2" />
            <circle r="34" fill="none" stroke="#c1cab3" strokeWidth="2" />
            <path d="M0-33v66m-33-33h66" stroke="#4b6559" strokeWidth="3" />
            <circle r="7" fill="#43594f" />
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function RollingDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(5000, 2600);
  return (
    <div ref={panel}>
      <RollingScene copy={copy} settings={rollingDefaults} time={time / 1000} />
      <ul className="mechanism-key" role="list"><li>{copy.left}</li><li>{copy.right}</li></ul>
    </div>
  );
}

export function RollingExperiment({ copy }: { copy: Copy }) {
  return <MechanicsLab copy={copy} defaults={rollingDefaults}
    controls={[
      { key: 'driveTeeth', min: 16, max: 30, step: 2, unit: 'teeth' },
      { key: 'drivenTeeth', min: 32, max: 54, step: 2, unit: 'teeth' },
      { key: 'thickness', min: 3, max: 8, step: 1, unit: 'mm' },
    ]}
    simulate={() => timedRun(4)}
    scene={(settings, time, labels) => <RollingScene copy={labels} settings={settings} time={time ?? 0} />}
    metrics={settings => {
      const result = rollingMill(settings);
      return [
        { key: 'turns', value: result.turns, unit: 'revolutions' },
        { key: 'torqueRatio', value: result.torqueRatio, unit: 'times' },
        { key: 'lengthRatio', value: result.lengthRatio, unit: 'times' },
      ];
    }} />;
}
