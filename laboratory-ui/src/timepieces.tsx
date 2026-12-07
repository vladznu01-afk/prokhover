import { useState } from 'react';
import { simulateClock, standardClock, type ClockInputs } from './clock-model';
import { measure, type Copy } from './format';
import { radiansPerDegree } from './physics/planar';
import { usePlayback } from './physics/use-playback';
import { ToothedWheel } from './toothed-wheel';
import { useVisibleLoop } from './use-visible-loop';

function ClockScene({ length, angle, ticks, copy }: { length: number; angle: number; ticks: number; copy: Copy }) {
  const rod = 60 + length * 86;
  const swing = angle / radiansPerDegree;
  const numbers = [12, 3, 6, 9];
  return (
    <figure className="crane-figure timepiece-figure">
      <svg viewBox="0 0 655 330" role="img" aria-label={copy.diagram}>
        <rect x="58" y="12" width="294" height="305" rx="14" fill="#806146" stroke="#60452f" strokeWidth="3" />
        <rect x="69" y="24" width="272" height="283" rx="8" fill="#f3e7cb" stroke="#ad845b" strokeWidth="3" />
        <path d="M75 30h261m-261 269h261" stroke="#c4a878" strokeWidth="2" />
        <path d={`M124 88V${158 + Math.min(ticks, 12) * 2}`} stroke="#695442" strokeWidth="2" />
        <g transform={`translate(124 ${158 + Math.min(ticks, 12) * 2})`}>
          <ellipse rx="15" ry="5" fill="#c6a05d" stroke="#836132" strokeWidth="2" />
          <path d="M-15 0v41q15 9 30 0V0" fill="#b08b50" stroke="#836132" strokeWidth="2" />
          <path d="M-8 7v32" stroke="#e1bd79" strokeWidth="2" />
        </g>

        <g transform={`translate(149 85) rotate(${-ticks * 18})`}>
          <ToothedWheel radius={26} teeth={10} fill="#b99457" />
        </g>
        <g transform={`translate(205 101) rotate(${ticks * 12})`} data-clock-escape-ticks={ticks}>
          <ToothedWheel radius={38} teeth={15} fill="#dbb869" />
        </g>
        <path d="M205 66v225" stroke="#9aa89a" strokeOpacity=".7" strokeWidth="2" strokeDasharray="4 5" />
        <g transform={`translate(205 54) rotate(${swing})`} data-clock-angle={swing}>
          <path d={`M0 10V${rod}`} stroke="#65563d" strokeWidth="4" />
          <ellipse cy={rod} rx="24" ry="20" fill="#bd914c" stroke="#815f32" strokeWidth="3" />
          <ellipse cy={rod - 1} rx="17" ry="13" fill="#dfbd79" stroke="#ac8244" strokeWidth="1.5" />
          <path d="M-34 34 -30 20 Q0-5 30 20l5 14-9-3-3-9Q0 6-23 22l-3 9Z" fill="#416155" stroke="#344d43" strokeWidth="2" />
        </g>
        <circle cx="205" cy="54" r="5" fill="#50594d" />

        <circle cx="494" cy="161" r="105" fill="#826446" stroke="#60452f" strokeWidth="3" />
        <circle cx="494" cy="161" r="96" fill="#faf2db" stroke="#b5956f" strokeWidth="2" />
        {Array.from({ length: 60 }, (_, index) => (
          <path key={index} d={index % 5 === 0 ? 'M494 74v9' : 'M494 75v4'}
                transform={`rotate(${index * 6} 494 161)`} stroke="#645844" strokeWidth={index % 5 === 0 ? 2 : 1} />
        ))}
        {numbers.map((number, index) => (
          <text key={number} x={494 + Math.sin(index * Math.PI / 2) * 67}
                y={166 - Math.cos(index * Math.PI / 2) * 67} textAnchor="middle" fill="#534631" fontSize="18">{number}</text>
        ))}
        <path d="M494 161 464 135m30 26 19-51" fill="none" stroke="#324940" strokeWidth="5" strokeLinecap="round" />
        <path d="M494 172V94" transform={`rotate(${ticks * 6} 494 161)`} data-clock-hand-ticks={ticks}
              stroke="#b65035" strokeWidth="2.7" strokeLinecap="round" />
        <circle cx="494" cy="161" r="5" fill="#324940" />
      </svg>
    </figure>
  );
}

export function ClockDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(6000, 2625);
  const angle = 0.18 * Math.cos(time / 1000 * Math.PI);
  const ticks = Math.floor((time + 500) / 1000);
  return (
    <div ref={panel}>
      <div style={{ opacity: Math.min(1, time / 250, (6000 - time) / 250) }}>
        <ClockScene copy={copy} length={1} angle={angle} ticks={ticks} />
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
  const controls = [
    { key: 'length', min: 0.3, max: 1.5, step: 0.05, unit: 'metre' },
    { key: 'amplitude', min: 4, max: 20, step: 1, unit: 'degree' },
  ] as const;
  const half = frame?.halfCycle ?? 0;
  return (
    <div data-react-experiment>
      <div className="lever-lab-layout">
        <ClockScene copy={copy} length={inputs.length} angle={frame?.rotation.angle ?? inputs.amplitude * radiansPerDegree}
                    ticks={frame?.ticks ?? 0} />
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
        <div><dt>{copy.halfCycle}</dt><dd>{half ? measure(half, copy.second) : '—'}</dd></div>
        <div><dt>{copy.period}</dt><dd>{half ? measure(2 * half, copy.second) : '—'}</dd></div>
        <div><dt>{copy.ticks}</dt><dd>{frame?.ticks ?? 0}</dd></div>
      </dl>
      <p className="lever-assumptions">{copy.assumptions}</p>
    </div>
  );
}
