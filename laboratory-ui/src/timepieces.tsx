import { useState } from 'react';
import { simulateClock, standardClock, type ClockInputs } from './clock-model';
import { measure, type Copy } from './format';
import { radiansPerDegree } from './physics/planar';
import { usePlayback } from './physics/use-playback';
import { ToothedWheel } from './toothed-wheel';
import { useVisibleLoop } from './use-visible-loop';

const driveTeeth = 28;
const pinionTeeth = 12;
const gearModule = 3.5;
const driveRadius = driveTeeth * gearModule / 2;
const pinionRadius = pinionTeeth * gearModule / 2;
const gearY = 108;
const driveX = 84;
const pinionX = driveX + driveRadius + pinionRadius;

const escapeTeeth = 15;
const escapePitch = 360 / escapeTeeth;
const escapeRadius = 45;
const escapeX = 266;
const anchorY = 41;
const maxAnchorAngle = 7;

function polar(radius: number, degrees: number) {
  const angle = degrees * radiansPerDegree;
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
}

const escapeOutline = Array.from({ length: escapeTeeth }, (_, tooth) => {
  const tip = -150 + tooth * escapePitch;
  return [
    polar(escapeRadius - 8, tip - escapePitch * .59),
    polar(escapeRadius, tip),
    polar(escapeRadius - 8, tip + escapePitch * .09),
  ].map(({ x, y }) => `${x},${y}`).join(' ');
}).join(' ');

// The locking points are half a tooth pitch out of phase. Map them back to the anchor at rest.
const pallets = [-150, -42].map((contact, index) => {
  const point = polar(escapeRadius, contact);
  const height = point.y + gearY - anchorY;
  const inverse = (index === 0 ? maxAnchorAngle : -maxAnchorAngle) * radiansPerDegree;
  return {
    x: point.x * Math.cos(inverse) - height * Math.sin(inverse),
    y: point.x * Math.sin(inverse) + height * Math.cos(inverse),
  };
});

function ClockScene({ length, angle, ticks, sinceTick, copy }: {
  length: number; angle: number; ticks: number; sinceTick: number; copy: Copy;
}) {
  const rod = 82 + length * 72;
  const swing = angle / radiansPerDegree;
  const anchorRotation = -Math.max(-maxAnchorAngle, Math.min(maxAnchorAngle, swing * 2));
  const step = ticks - (ticks ? Math.max(0, 1 - sinceTick / .13) : 0);
  const wheelRotation = step * escapePitch / 2;
  // The pinion and escape wheel share a shaft; the offset in the drawing exposes both.
  const driveRotation = -(wheelRotation * pinionTeeth + 360 * .375) / driveTeeth;
  const pinionRotation = wheelRotation + 360 * .125 / pinionTeeth;
  const weightY = 179 + step * 2;
  const palletEngaged = sinceTick >= .13 && Math.abs(anchorRotation) > maxAnchorAngle - .05;
  return (
    <figure className="crane-figure timepiece-figure">
      <svg viewBox="0 0 536 280" role="img" aria-label={copy.diagram}>
        <rect x="14" y="13" width="331" height="254" rx="12" fill="#faf2db" stroke="#dacba7" strokeWidth="2" />
        <path d="M366 44v181" stroke="#d6c6a5" strokeWidth="2" />
        <path d={`M${pinionX} ${gearY}H${escapeX}`} stroke="#725f44" strokeWidth="3" strokeDasharray="4 5" />
        <path d={`M${driveX - 18} ${gearY}V${weightY}`} stroke="#695442" strokeWidth="2" />
        <g transform={`translate(${driveX - 18} ${weightY})`} data-clock-weight>
          <rect x="-12" width="24" height="37" rx="5" fill="#ad8547" stroke="#745634" strokeWidth="2" />
          <path d="M-5 7v23" stroke="#e0bf79" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g transform={`translate(${driveX} ${gearY}) rotate(${driveRotation})`}>
          <ToothedWheel radius={driveRadius + 2.5} toothDepth={5.8} teeth={driveTeeth} fill="#b99457" />
          <circle r="18" fill="#aa8050" stroke="#6b5238" strokeWidth="2" />
          <circle r="4" fill="#5c4d39" />
        </g>
        <g transform={`translate(${pinionX} ${gearY}) rotate(${pinionRotation})`}>
          <ToothedWheel radius={pinionRadius + 2.5} toothDepth={5.8} teeth={pinionTeeth} fill="#ddb467" />
        </g>

        <path d={`M${escapeX} ${anchorY + 9}v184`} stroke="#796b52" strokeOpacity=".36" strokeWidth="1.5" strokeDasharray="4 5" />
        <g transform={`translate(${escapeX} ${anchorY}) rotate(${swing})`} data-clock-angle={swing}>
          <path d={`M0 10V${rod}`} stroke="#6f5c43" strokeWidth="4" />
          <circle cy={rod} r="17" fill="#bd914c" stroke="#815f32" strokeWidth="2" />
          <path d={`M-8 ${rod}a8 8 0 0 1 8-8`} fill="none" stroke="#e8c989" strokeWidth="2" />
        </g>
        <g transform={`translate(${escapeX} ${gearY}) rotate(${wheelRotation})`} data-clock-escape-ticks={ticks}>
          <polygon points={escapeOutline} fill="#d9b167" stroke="#79603b" strokeWidth="1.6" />
          <circle r="29" fill="none" stroke="#f8dfa6" strokeWidth="2" />
          <path d="M-23 0H23M0-23V23" stroke="#8d7042" strokeWidth="2" />
          <circle r="5" fill="#6b563b" />
        </g>
        <g transform={`translate(${escapeX} ${anchorY}) rotate(${anchorRotation})`}>
          <path d={`M${pallets[0].x} ${pallets[0].y - 4}Q-30 6 0 0Q30 6 ${pallets[1].x} ${pallets[1].y - 4}`}
                fill="none" stroke="#3b5f51" strokeWidth="5.5" strokeLinecap="round" />
          {pallets.map(({ x, y }, index) => {
            const engaged = palletEngaged && ticks % 2 === index;
            return (
              <path key={index} d={`M${x} ${y - 7}v6`}
                    stroke={engaged ? '#bb623c' : '#3b5f51'} strokeWidth="5"
                    strokeLinecap="round" data-clock-pallet={engaged ? 'engaged' : 'released'} />
            );
          })}
        </g>
        <circle cx={escapeX} cy={anchorY} r="5" fill="#3b5f51" stroke="#faf2db" strokeWidth="1.5" />

        <g transform="translate(448 133)">
          <circle r="70" fill="#eddcba" stroke="#806146" strokeWidth="2.5" />
          <circle r="63" fill="#fff9e9" stroke="#b5956f" strokeWidth="1.5" />
          {Array.from({ length: 60 }, (_, index) => (
            <path key={index} d={index % 5 === 0 ? 'M0-58v7' : 'M0-58v3'}
                  transform={`rotate(${index * 6})`} stroke="#645844" strokeWidth={index % 5 === 0 ? 2 : 1} />
          ))}
          {[12, 3, 6, 9].map((number, index) => {
            const { x, y } = polar(40, index * 90 - 90);
            return <text key={number} x={x} y={y + 4.5} textAnchor="middle" fill="#534631" fontSize="14">{number}</text>;
          })}
          <path d="M-21-19 0 0 12-33" fill="none" stroke="#324940" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M0 10V-50" transform={`rotate(${step * 6})`} data-clock-hand-ticks={ticks}
                stroke="#b65035" strokeWidth="2.5" strokeLinecap="round" />
          <circle r="4" fill="#324940" />
        </g>
      </svg>
    </figure>
  );
}

const escapeStages = ['lockTooth', 'releaseTooth', 'catchTooth'] as const;

function EscapementSteps({ copy, active }: { copy: Copy; active: number }) {
  return <ol className="mechanics-steps">
    {escapeStages.map((stage, index) => (
      <li key={stage} aria-current={index === active ? 'step' : undefined}>
        <svg viewBox="0 0 100 66" aria-hidden="true">
          <path d={`M10 58 16 42 27 35 33 51 44 38 55 31 62 47 73 32 84 25 91 45V62H10Z`}
                fill="#d9b167" stroke="#79603b" strokeWidth="2" />
          {index === 0 && <path d="M52 11v19h-9" fill="none" stroke="#3b5f51" strokeWidth="7" strokeLinecap="round" />}
          {index === 1 && <path d="m53 7 11 13-7 6M44 21l17-4m-5-4 5 4-4 5" fill="none" stroke="#3b5f51" strokeWidth="4" strokeLinecap="round" />}
          {index === 2 && <path d="M82 7v17h-9" fill="none" stroke="#3b5f51" strokeWidth="7" strokeLinecap="round" />}
          <circle cx={index === 2 ? 84 : 55} cy={index === 2 ? 25 : 31} r="3.5" fill="#a53c24" />
        </svg>
        <strong>{copy[stage]}</strong>
        <span>{copy[stage + 'Detail']}</span>
      </li>
    ))}
  </ol>;
}

export function ClockDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(6000, 2625);
  const angle = 0.18 * Math.cos(time / 1000 * Math.PI);
  const ticks = Math.floor((time + 500) / 1000);
  const sinceTick = (time + 500) / 1000 - ticks;
  const stage = sinceTick < .13 ? 1 : sinceTick < .48 && ticks > 0 ? 2 : 0;
  return (
    <div ref={panel}>
      <EscapementSteps copy={copy} active={stage} />
      <div style={{ opacity: Math.min(1, time / 250, (6000 - time) / 250) }}>
        <ClockScene copy={copy} length={1} angle={angle} ticks={ticks} sinceTick={sinceTick} />
      </div>
      <ul className="mechanism-key" role="list">
        <li>{copy.movement}</li>
        <li>{copy.dial}</li>
      </ul>
    </div>
  );
}

export function ClockExperiment({ copy }: { copy: Copy }) {
  const [inputs, setInputs] = useState<ClockInputs>(standardClock);
  const { playback, play, clear } = usePlayback<ReturnType<typeof simulateClock>['frames'][number]>();
  const frame = playback?.simulation.frames[playback.index];
  const completed = playback && playback.index === playback.simulation.frames.length - 1;
  const controls = [
    { key: 'length', min: 0.3, max: 1.5, step: 0.05, unit: 'metre' },
    { key: 'amplitude', min: 4, max: 20, step: 1, unit: 'degree' },
  ] as const;
  const half = frame?.halfCycle ?? 0;
  return (
    <div data-react-experiment>
      <div className="lever-lab-layout">
        <ClockScene copy={copy} length={inputs.length} angle={frame?.rotation.angle ?? inputs.amplitude * radiansPerDegree}
                    ticks={frame?.ticks ?? 0} sinceTick={frame && !completed ? frame.time - frame.lastTick : 1} />
        <div className="lever-controls">
          {controls.map(({ key, min, max, step, unit }) => (
            <label key={key} className="lever-control">
              <span>{copy[key]}</span><output>{measure(inputs[key], copy[unit])}</output>
              <input type="range" min={min} max={max} step={step} value={inputs[key]}
                     aria-label={copy[key]} aria-valuetext={measure(inputs[key], copy[unit])}
                     onChange={event => {
                       setInputs({ ...inputs, [key]: event.currentTarget.valueAsNumber });
                       clear();
                     }} />
            </label>
          ))}
        </div>
      </div>
      <div className="lever-actions">
        <button type="button" className="lever-primary" onClick={() => play(simulateClock(inputs), 1.3)}>{copy.run}</button>
        <button type="button" onClick={() => { setInputs(standardClock); clear(); }}>{copy.reset}</button>
      </div>
      <dl className="lever-metrics">
        <div><dt>{copy.elapsed}</dt><dd>{measure(frame?.time ?? 0, copy.second)}</dd></div>
        <div><dt>{copy.halfCycle}</dt><dd>{half ? measure(half, copy.second) : '—'}</dd></div>
        <div><dt>{copy.period}</dt><dd>{half ? measure(2 * half, copy.second) : '—'}</dd></div>
        <div><dt>{copy.ticks}</dt><dd>{frame?.ticks ?? 0}</dd></div>
      </dl>
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}
