import type { LabProps } from '../../../challenge';
import { measure, type Copy } from '../../../format';
import { DemoCard, MechanicsLab } from '../../../mechanics-lab';
import {
  flywheelDefaults, flywheelMaxSpeed, flywheelRunTime, flywheelStartSpeed, flywheelState, simulateFlywheel,
} from './model';
import { radiansPerDegree } from '../../../physics/planar';
import { DemoControls } from '../../../demo-controls';
import { useVisibleLoop } from '../../../use-visible-loop';

type FlywheelSettings = typeof flywheelDefaults;
type FlywheelFrame = ReturnType<typeof flywheelState>;

const light = { rimMass: 4, pulse: 3 };
const heavy = { rimMass: 16, pulse: 3 };
const lightColor = '#a64b20';
const heavyColor = '#276b5b';
const demoCycleDuration = 1;
const demoNumber = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 3 });
const demoCycleMilliseconds = 8000;

function Rotor({ copy, settings, frame, color }: {
  copy: Copy; settings: FlywheelSettings; frame: FlywheelFrame; color: string;
}) {
  const rimWidth = 9 + (settings.rimMass - 4) * 1.15;
  return <figure className="crane-figure flywheel-rotor">
    <svg viewBox="0 0 270 186" role="img" aria-label={copy.diagram}>
      <path d="M66 166h138m-114 0 20-60h50l20 60" fill="#d1c5aa" stroke="#76674e" strokeWidth="4"
            strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(135 86) rotate(${(frame.rotation.angle / radiansPerDegree) % 360})`}
         data-rotor-angle={frame.rotation.angle}>
        <circle r="65" fill="#f3edda" stroke="#344c43" strokeWidth="3" />
        <path d="M-58 0H58M-29-50l58 100m0-100-58 100" stroke="#7e9489" strokeWidth="9" />
        <circle r={64 - rimWidth / 2} fill="none" stroke={color} strokeWidth={rimWidth} />
        <path d="M-31-54a62 62 0 0 1 62 0" fill="none" stroke="#ffca78" strokeWidth="5" strokeLinecap="round" />
        <circle r="15" fill="#b88045" stroke="#684730" strokeWidth="3" />
      </g>
      <circle cx="135" cy="86" r="6" fill="#32453d" />
    </svg>
  </figure>;
}

function SpeedPlot({ copy, duration, time, series, repeat = false }: {
  copy: Copy;
  duration: number;
  time: number;
  series: { settings: FlywheelSettings; color: string; frame: FlywheelFrame }[];
  repeat?: boolean;
}) {
  const x = (seconds: number) => 34 + seconds / duration * 284;
  const y = (speed: number) => 104 - (speed - flywheelStartSpeed) / (flywheelMaxSpeed - flywheelStartSpeed) * 84;
  const marks = Array.from({ length: 1 + duration * 2 }, (_, index) => index / 2);

  return <figure className="flywheel-speed-plot">
    <figcaption>{copy.speed} · {copy.angularUnit}{repeat && <> · {copy.oneCycle}</>}</figcaption>
    <svg viewBox="0 0 336 137" role="img" aria-label={copy.graph}>
      {[8, 9, 10].map(speed => <g key={speed}>
        <line x1={x(0)} x2={x(duration)} y1={y(speed)} y2={y(speed)} stroke="#b7a98c" />
        <text x="26" y={y(speed) + 4} textAnchor="end">{speed}</text>
      </g>)}
      {marks.filter(second => repeat || Number.isInteger(second)).map(second => <text key={second}
        x={x(second)} y="124" textAnchor="middle">{measure(second, copy.secondUnit)}</text>)}
      {series.map(({ settings, color }) => <polyline key={color} fill="none" stroke={color}
        strokeWidth="2.8" strokeLinejoin="round" points={marks.map(second =>
          `${x(second)},${y(flywheelState(settings, second).rotation.angularVelocity)}`).join(' ')} />)}
      <line x1={x(time)} x2={x(time)} y1="13" y2="104" stroke="#574e40" strokeDasharray="3 3" />
      {series.map(({ color, frame }, index) => <circle key={color} cx={x(time)} r={index === 0 ? 5.5 : 3.5} fill={color}
        stroke="#fff9eb" strokeWidth="1.4" cy={y(frame.rotation.angularVelocity)} />)}
    </svg>
  </figure>;
}

function Phase({ copy, state }: { copy: Copy; state: 'ready' | 'charging' | 'releasing' | 'complete' }) {
  return <p className="flywheel-phase" data-flywheel-phase={state}>{copy[state]}</p>;
}

function EnergyFlow({ copy, charging }: { copy: Copy; charging: boolean }) {
  return <div className="flywheel-flow" data-energy-phase={charging ? 'charging' : 'releasing'}>
    <div className="flywheel-flow-route">
      <span>{copy.flowMotor}</span><b aria-hidden="true">→</b><span>{copy.flowLoad}</span>
    </div>
    <div className="flywheel-flow-route flywheel-flow-extra">
      <span>{charging ? copy.flowMotor : copy.flowWheel}</span><b aria-hidden="true">→</b>
      <span>{charging ? copy.flowWheel : copy.flowLoad}</span>
    </div>
    <p>{charging ? copy.flowCharging : copy.flowReleasing}</p>
  </div>;
}

export function Demo({ copy }: { copy: Copy }) {
  const player = useVisibleLoop(null, 4000);
  const { panel, time } = player;
  // Only the graph cursor wraps. The wheels preserve their angle between motor cycles.
  const seconds = time / demoCycleMilliseconds;
  const wheels = [
    { settings: light, label: copy.light, color: lightColor, frame: flywheelState(light, seconds) },
    { settings: heavy, label: copy.heavy, color: heavyColor, frame: flywheelState(heavy, seconds) },
  ];
  const { charging, cycleTime } = wheels[0].frame;

  return <div ref={panel} className="flywheel-demo">
    <DemoControls player={player} copy={copy} />
    <EnergyFlow copy={copy} charging={charging} />
    <div className="lever-demo">
      {wheels.map(({ settings, label, color, frame }) => (
        <DemoCard key={settings.rimMass} title={`${label} · ${measure(settings.rimMass, copy.kg)}`}>
          <Rotor copy={copy} settings={settings} frame={frame} color={color} />
          <dl className="lever-comparison-metrics">
            <div><dt>{copy.peakSpeed}</dt>
              <dd data-peak-speed={flywheelState(settings, 0.5).maxSpeed}>
                {demoNumber.format(flywheelState(settings, 0.5).maxSpeed)} {copy.angularUnit}
              </dd>
            </div>
            <div><dt>{copy.variation}</dt>
              <dd>{demoNumber.format(flywheelState(settings, 0.5).maxSpeed - flywheelStartSpeed)} {copy.angularUnit}</dd>
            </div>
          </dl>
        </DemoCard>
      ))}
    </div>
    <SpeedPlot copy={copy} duration={demoCycleDuration} time={cycleTime} series={wheels} repeat />
  </div>;
}

function labPhase(frame: FlywheelFrame) {
  if (frame.time >= flywheelRunTime) return 'complete';
  return frame.charging ? 'charging' : 'releasing';
}

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab challenges={challenges} copy={copy} defaults={flywheelDefaults}
    controls={[
      { key: 'rimMass', min: 4, max: 16, step: 2, unit: 'kg' },
      { key: 'pulse', min: 1, max: 4, step: 0.5, unit: 'torqueUnit' },
    ]}
    simulate={simulateFlywheel}
    scene={(settings, frame, labels) => {
      const reading = frame ?? flywheelState(settings, 0);
      return <div className="flywheel-lab-scene">
        <Phase copy={labels} state={frame ? labPhase(frame) : 'ready'} />
        <Rotor copy={labels} settings={settings} frame={reading} color={heavyColor} />
        <SpeedPlot copy={labels} duration={flywheelRunTime} time={reading.time}
                   series={[{ settings, color: heavyColor, frame: reading }]} />
      </div>;
    }}
    metrics={(settings, frame) => {
      const reading = frame ?? flywheelState(settings, 0);
      return [
        { key: 'speed', value: reading.rotation.angularVelocity, unit: 'angularUnit' },
        { key: 'variation', value: reading.maxSpeed - reading.minSpeed, unit: 'angularUnit' },
        { key: 'stored', value: reading.energy, unit: 'joule' },
      ];
    }} />;
}
