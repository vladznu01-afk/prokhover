import { timedRun } from '../../../physics/simulation';
import type { LabProps } from '../../../challenge';
import { useId } from 'react';
import { measure, type Copy } from '../../../format';
import { MechanicsLab } from '../../../mechanics-lab';
import { initialStrip, rollingDefaults, rollingMill, millMotion } from './model';
import { ToothedWheel } from '../../../toothed-wheel';
import { useVisibleLoop } from '../../../use-visible-loop';
import { DemoControls } from '../../../demo-controls';

function Gear({ x, y, teeth, pitch, angle, fill }: {
  x: number; y: number; teeth: number; pitch: number; angle: number; fill: string;
}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <ToothedWheel radius={pitch + 2.2} toothDepth={5} teeth={teeth} fill={fill} />
    <circle cy={-pitch * .78} r="5" fill="#723719" stroke="#fff4cc" strokeWidth="2" />
  </g>;
}

function RollingScene({ copy, settings, inputTurns, demo = false }: {
  copy: Copy; settings: typeof rollingDefaults; inputTurns: number; demo?: boolean;
}) {
  const { lengthRatio, finalLength } = rollingMill(settings);
  const { inputAngle, upperAngle, lowerAngle, exitTravel, entryTravel } = millMotion(settings, inputTurns);
  const id = useId();
  const drive = settings.driveTeeth * 1.28;
  const driven = settings.drivenTeeth * 1.28;
  const smallX = 162 - driven - drive;
  const halfGap = settings.thickness * 1.5;
  const centre = 174;
  const radius = 56;
  const offset = radius + halfGap;
  const top = centre - 62;
  const bottom = centre + 62;
  const bite = Math.sqrt(radius ** 2 - (offset - 12) ** 2);
  const strip = `M416 162H${562 - bite} A56 56 0 0 0 562 ${centre - halfGap}H708v${2 * halfGap}H562 A56 56 0 0 0 ${562 - bite} 186H416Z`;

  return <div className="rolling-scene">
    <figure className="crane-figure mill-figure">
      <svg viewBox="0 0 730 350" role="img" aria-label={copy.diagram}>
        <defs>
          <linearGradient id={id} x2="0" y2="100%">
            <stop stopColor="#55716b" /><stop offset=".32" stopColor="#c9d4c3" />
            <stop offset=".6" stopColor="#91a69b" /><stop offset="1" stopColor="#49635e" />
          </linearGradient>
        </defs>
        <g fill="#294f44" fontSize="24" fontWeight="650" fontFamily="system-ui, sans-serif" textAnchor="middle">
          <text x="128" y="26">{copy.gearbox}</text>
          <text x="337" y="26">{copy.pair}</text>
          <text x="562" y="26">{copy.rolls}</text>
        </g>
        <g data-rolling-drive>
          <Gear x={smallX} y={top} teeth={settings.driveTeeth} pitch={drive} angle={inputAngle} fill="#e1a456" />
        </g>
        <g data-rolling-driven>
          <Gear x={162} y={top} teeth={settings.drivenTeeth} pitch={driven}
                angle={upperAngle - 90 / settings.drivenTeeth} fill="#8daea1" />
        </g>
        {[top, bottom].map((y, index) => {
          const rollY = centre + (index ? offset : -offset);
          const angle = index ? lowerAngle : upperAngle;
          return <g key={index}>
            {!index && <rect x="162" y={y - 10} width="175" height="20" fill={`url(#${id})`} stroke="#41564c"/>}
            <Gear x={337} y={y} teeth={32} pitch={62} angle={angle - 90 / 32} fill="#afbfab" />
            <path d={`M337 ${y - 10}L495 ${rollY - 10}v20L337 ${y + 10}Z`} fill={`url(#${id})`} stroke="#41564c" />
            <path d={`M495 ${rollY - radius}a38 56 0 0 0 0 112h67v-112Z`}
                  fill={`url(#${id})`} stroke="#41564c" strokeWidth="2" />
          </g>;
        })}
        <path d={strip} fill="#d88a51" stroke="#954e27" strokeWidth="2" data-rolled-strip={settings.thickness} />
        <g stroke="#fff5db" strokeWidth="3" fill="none">
          <path d="M418 174H562" strokeDasharray="4 14" strokeDashoffset={-entryTravel} />
          <path d="M562 174H706" strokeDasharray={`4 ${18 * lengthRatio - 4}`} strokeDashoffset={-exitTravel} />
        </g>
        {[centre - offset, centre + offset].map((y, index) => (
          <g key={index} transform={`translate(562 ${y}) rotate(${index ? lowerAngle : upperAngle})`} data-rolling-roll>
            <circle r={radius} fill="#78998e" stroke="#334f46" strokeWidth="2.5" />
            <circle r="46" fill="none" stroke="#d4dfca" strokeWidth="2" />
            <path d="M0-46v92m-46-46h92" stroke="#49665d" strokeWidth="3" />
            <circle r="10" fill="#38584c" /><circle cy="-44" r="6" fill="#fff3c9" stroke="#38584c" strokeWidth="2" />
          </g>
        ))}
        <path d={`M${smallX} ${top + drive + 6}V195 M162 ${top + driven + 6}V195`}
              fill="none" stroke="#907a59" strokeWidth="1.5" />
        <path d={`M415 ${bottom + 13}V305`} fill="none" stroke="#907a59" strokeWidth="1.5" />
        <g fill="none" stroke="#28594c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M625 ${centre - offset + 13}q5-29-12-52m-1 13 1-13 12 4`} />
          <path d={`M625 ${centre + offset - 13}q5 29-12 52m-1-13 1 13 12-4`} />
        </g>
        <path d="M638 150h62m-11-8 11 8-11 8" stroke="#984722" strokeWidth="4" fill="none" />
        <g textAnchor="middle" fontFamily="system-ui, sans-serif" fill="#55422f" fontWeight="650" fontSize="24">
          <text x={smallX} y="222">{settings.driveTeeth}</text>
          <text x="162" y="222">{settings.drivenTeeth}</text>
          <text x="415" y="330">{copy.shafts}</text>
          <text x="669" y="205" fontSize="19">{copy.strip}</text>
        </g>
      </svg>
      <figcaption>{demo && <strong>{copy.turnComparison}</strong>} {copy.rollDrive}</figcaption>
    </figure>
    <div className="mechanics-lengths" data-length-ratio={lengthRatio}>
      <strong>{copy.samePiece}</strong>
      {[
        { label: copy.beforeRolling, ...initialStrip },
        { label: copy.afterRolling, length: finalLength, thickness: settings.thickness },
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
  const player = useVisibleLoop(null, 6000);
  return <div ref={player.panel}>
    <DemoControls player={player} copy={copy} />
    <RollingScene copy={copy} settings={rollingDefaults} demo inputTurns={player.time / 6000} />
  </div>;
}

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab challenges={challenges} copy={copy} defaults={rollingDefaults}
    controls={[
      { key: 'driveTeeth', min: 16, max: 30, step: 2, unit: 'teeth' },
      { key: 'drivenTeeth', min: 32, max: 54, step: 2, unit: 'teeth' },
      { key: 'thickness', min: 3, max: 8, step: 1, unit: 'mm' },
    ]}
    simulate={() => timedRun(2.8)}
    scene={(settings, time, labels) => <RollingScene copy={labels} settings={settings} inputTurns={(time ?? 0) / 2.8} />}
    metrics={settings => {
      const result = rollingMill(settings);
      return [
        { key: 'turns', value: result.turns, unit: 'revolutions' },
        { key: 'torqueRatio', value: result.torqueRatio, unit: 'times' },
        { key: 'finalLength', value: result.finalLength, unit: 'centimetre' },
      ];
    }} />;
}
