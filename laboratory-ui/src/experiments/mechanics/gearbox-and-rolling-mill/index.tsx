import { timedRun } from '../../../physics/simulation';
import type { LabProps } from '../../../challenge';
import { useId } from 'react';
import { measure, type Copy } from '../../../format';
import { MechanicsLab } from '../../../mechanics-lab';
import { rollingDefaults, rollingMill } from './model';
import { ToothedWheel } from '../../../toothed-wheel';
import { useVisibleLoop } from '../../../use-visible-loop';

function RollingScene({ copy, settings, time }: { copy: Copy; settings: typeof rollingDefaults; time: number }) {
  const { turns, lengthRatio } = rollingMill(settings);
  const clip = useId();
  const thickness = settings.thickness * 3;
  const drive = settings.driveTeeth * 1.07;
  const driven = settings.drivenTeeth * 1.07;
  const outputX = 83 + drive + driven - 3;
  const inputTurns = Math.min(1, time / 2.8);
  const outputTurns = inputTurns * turns;
  const rollerAngle = outputTurns * 360;
  const strip = `M23 95H177l13 ${12 - thickness / 2}H333v${thickness}H190L177 119H23Z`;
  const feedPixels = outputTurns * 2 * Math.PI * 37;
  const rollOffset = 37 + thickness / 2;

  return <div className="rolling-scene">
    <div className="mechanics-pair">
      <figure className="crane-figure mechanics-detail">
        <figcaption>{copy.left}</figcaption>
        <svg viewBox="0 0 360 174" role="img" aria-label={copy.gearDiagram}>
          <rect x="22" y="24" width="291" height="124" rx="8" fill="#ede5d0" stroke="#af9f80" />
          <path d="M37 86H83" stroke="#8c8875" strokeWidth="9" />
          <path d={`M${outputX} 86H332`} stroke="#55766b" strokeWidth="10" />
          <path d="m325 77 13 9-13 9" stroke="#294f44" strokeWidth="3" fill="none" />
          <g transform={`translate(83 86) rotate(${inputTurns * 360})`} data-rolling-drive>
            <ToothedWheel radius={drive} teeth={settings.driveTeeth} fill="#d2a15a" />
            <circle cy={-drive * .83} r="4" fill="#783516" />
          </g>
          <g transform={`translate(${outputX} 86) rotate(${-rollerAngle + 180 / settings.drivenTeeth})`} data-rolling-driven>
            <ToothedWheel radius={driven} teeth={settings.drivenTeeth} fill="#8fa398" />
            <circle cy={-driven * .83} r="4" fill="#275748" />
          </g>
        </svg>
        <p>{copy.inputShaft} <strong>{measure(inputTurns, copy.revolutions)}</strong> · {copy.outputShaft} <strong>{measure(outputTurns, copy.revolutions)}</strong></p>
      </figure>
      <figure className="crane-figure mechanics-detail">
        <figcaption>{copy.right}</figcaption>
        <svg viewBox="0 0 360 208" role="img" aria-label={copy.rollDiagram}>
          <defs><clipPath id={clip}><path d={strip} /></clipPath></defs>
          <path d="M21 107H72m-8-7 8 7-8 7" fill="none" stroke="#55766b" strokeWidth="4"
                transform="translate(0 -57)" />
          <rect x="160" y="19" width="57" height="175" rx="5" fill="#c6c6af" stroke="#617168" strokeWidth="2" />
          <path d={`M72 50h20V${107 + rollOffset}H190M92 ${107 - rollOffset}H190`} stroke="#55766b" strokeWidth="4" fill="none" />
          <path d={strip} fill="#d68954" stroke="#975632" strokeWidth="2" data-rolled-strip={settings.thickness} />
          <g clipPath={`url(#${clip})`} stroke="#fff1cd" strokeWidth="2.5">
            <path d="M23 107H177" strokeDasharray="4 12" strokeDashoffset={-feedPixels / lengthRatio} />
            <path d="M190 107H333" strokeDasharray={`4 ${16 * lengthRatio - 4}`} strokeDashoffset={-feedPixels} />
          </g>
          {[-1, 1].map(side => (
            <g key={side} transform={`translate(190 ${107 + side * rollOffset}) rotate(${side * rollerAngle})`} data-rolling-roll>
              <circle r="37" fill="#829589" stroke="#445a51" strokeWidth="2" />
              <circle r="29" fill="none" stroke="#c1cab3" strokeWidth="2" />
              <path d="M0-29v58m-29-29h58" stroke="#4b6559" strokeWidth="3" />
              <circle cy="-27" r="4" fill="#274b40" />
            </g>
          ))}
        </svg>
        <p>{copy.rollDrive}</p>
      </figure>
    </div>
    <div className="mechanics-lengths" data-length-ratio={lengthRatio}>
      <strong>{copy.samePiece}</strong>
      {[
        { label: copy.beforeRolling, length: 10, thickness: 8 },
        { label: copy.afterRolling, length: 10 * lengthRatio, thickness: settings.thickness },
      ].map(piece => <div key={piece.label} className="mechanics-length-row">
        <span>{piece.label} · {measure(piece.length, copy.centimetre)} × {measure(piece.thickness, copy.mm)}</span>
        <span className="mechanics-length-scale" aria-hidden="true">
          <span style={{ width: `${piece.length / 30 * 100}%`, height: `${piece.thickness * 2}px` }} />
        </span>
      </div>)}
    </div>
  </div>;
}

export function Demo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(5000, 3300);
  return <div ref={panel}><RollingScene copy={copy} settings={rollingDefaults} time={time / 1000} /></div>;
}

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab challenges={challenges} copy={copy} defaults={rollingDefaults}
    controls={[
      { key: 'driveTeeth', min: 16, max: 30, step: 2, unit: 'teeth' },
      { key: 'drivenTeeth', min: 32, max: 54, step: 2, unit: 'teeth' },
      { key: 'thickness', min: 3, max: 8, step: 1, unit: 'mm' },
    ]}
    simulate={() => timedRun(2.8)}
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
