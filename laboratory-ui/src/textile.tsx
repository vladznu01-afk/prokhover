import { useId } from 'react';
import { type Copy } from './format';
import { DemoCard, MechanicsLab } from './mechanics-lab';
import { sewingDefaults, stitching, timedRun } from './mechanics-models';
import { useVisibleLoop } from './use-visible-loop';

function Loom({ copy, time }: { copy: Copy; time: number }) {
  const pass = Math.floor(time);
  const across = time - pass;
  const shuttleY = 62 + 135 * (pass % 2 ? 1 - across : across);

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 440 250" role="img" aria-label={copy.loomDiagram}>
        <rect x="31" y="30" width="375" height="192" rx="6" fill="#eadcba" stroke="#79593c" strokeWidth="10" />
        <path d="M64 46V210 M370 46V210" stroke="#9c7248" strokeWidth="11" strokeLinecap="round" />
        {Array.from({ length: 10 }, (_, index) => {
          const y = 62 + index * 15;
          return <path key={index} d={`M68 ${y}H370`} stroke={index % 2 === pass % 2 ? '#f8edcc' : '#aa9470'}
                       strokeWidth={index % 2 === pass % 2 ? 4 : 2} />;
        })}
        {Array.from({ length: 11 + Math.min(pass, 6) }, (_, index) => {
          const x = 81 + index * 11;
          return <path key={index} d={`M${x} 60V199`} stroke="#588073" strokeWidth="4"
                       strokeDasharray="15 15" strokeDashoffset={index % 2 * 15} />;
        })}
        <path d={`M${204 + Math.min(pass, 6) * 11} ${pass % 2 ? 197 : 62}V${shuttleY}`}
              stroke="#588073" strokeWidth="4" />
        <g transform={`translate(${204 + Math.min(pass, 6) * 11} ${shuttleY})`} data-textile-shuttle>
          <path d="M-12 0Q-10-12 0-19 10-12 12 0 10 12 0 19-10 12-12 0Z" fill="#b87945" stroke="#735234" strokeWidth="2" />
          <rect x="-4" y="-9" width="8" height="18" rx="4" fill="#41695c" />
        </g>
      </svg>
    </figure>
  );
}

function SewingScene({ copy, cycles, length }: { copy: Copy; cycles: number; length: number }) {
  const id = useId();
  const phase = cycles % 1;
  const completed = Math.min(7, Math.floor(cycles));
  const needle = 94 + 54 * Math.sin(Math.PI * phase) ** 2;
  const feed = completed + Math.max(0, (phase - 0.8) * 5);
  const spacing = length * 9;

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 440 250" role="img" aria-label={copy.sewingDiagram}>
        <defs><clipPath id={id}><rect x="22" y="128" width="343" height="44" /></clipPath></defs>
        <path d="M59 91V64q0-30 30-30h245q34 0 34 33v92h-53V86H109v19H59Z"
              fill="#557163" stroke="#344c42" strokeWidth="3" />
        <path d="M63 63q4-23 27-23h242" stroke="#95ac96" strokeWidth="3" fill="none" />
        <circle cx="361" cy="68" r="26" fill="#727667" stroke="#434e41" strokeWidth="4" />
        <path d="M361 48v40m-20-20h40" transform={`rotate(${cycles * 360} 361 68)`} stroke="#bdbba1" strokeWidth="3" />
        <rect x="164" y="20" width="26" height="18" rx="3" fill="#bc673e" />
        <path d={`M176 33 91 56V${needle}`} fill="none" stroke="#aa5035" strokeWidth="2.6" />
        <path d="M22 131H365v16H22z" fill="#b98455" stroke="#895d3b" />
        <path d="M22 147H365v15H22z" fill="#d8ae79" stroke="#895d3b" />
        <g clipPath={`url(#${id})`} stroke="#aa5035" strokeWidth="3" fill="none" data-stitch-count={completed}>
          {Array.from({ length: completed }, (_, index) => {
            const x = 91 + (feed - index) * spacing;
            return <path key={index} d={`M${x} 136h${-spacing * 0.8}v16`} />;
          })}
        </g>
        <path d={`M91 ${needle - 43}v44`} stroke="#3d524a" strokeWidth="2.5" />
        <ellipse cx="225" cy="207" rx="34" ry="17" fill="#648478" stroke="#455f54" strokeWidth="2" />
        <path d="M202 202q22-10 46 0m-48 5q24 10 48 0" fill="none" stroke="#c6d9bb" strokeWidth="2" />
        <path d="M225 192 137 174 91 150" fill="none" stroke="#367264" strokeWidth="3" />
        {phase > 0.38 && phase < 0.72 && (
          <path d="M91 150c21 4 25 31 8 30-14-1-15-18-8-30Z" fill="none" stroke="#aa5035" strokeWidth="3" />
        )}
      </svg>
    </figure>
  );
}

export function TextileDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(6000, 3450);
  return <div ref={panel} className="lever-demo">
    <DemoCard title={copy.weave}><Loom copy={copy} time={time / 1000} /></DemoCard>
    <DemoCard title={copy.sew}><SewingScene copy={copy} cycles={time / 1000} length={3} /></DemoCard>
  </div>;
}

export function TextileExperiment({ copy }: { copy: Copy }) {
  return <MechanicsLab copy={copy} defaults={sewingDefaults}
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
