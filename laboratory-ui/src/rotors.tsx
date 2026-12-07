import { useId } from 'react';
import { measure, type Copy } from './format';
import { DemoCard, MechanicsLab } from './mechanics-lab';
import { energyDefaults, flywheelDefaults, initialRotorEnergy, simulateEnergy, simulateFlywheel } from './mechanics-models';
import { radiansPerDegree } from './physics/planar';
import { useVisibleLoop } from './use-visible-loop';

function Rotor({ copy, angle, heavy = false, power = false, heat = 0 }: {
  copy: Copy; angle: number; heavy?: boolean; power?: boolean; heat?: number;
}) {
  const id = useId();
  return <figure className="crane-figure">
    <svg viewBox="0 0 450 250" role="img" aria-label={copy.diagram}>
      <defs>
        <linearGradient id={id} x2="90%" y2="100%">
          <stop stopColor="#9bafa3" /><stop offset="1" stopColor="#4a665a" />
        </linearGradient>
      </defs>
      <path d="M37 224H414" stroke="#c6baa0" strokeWidth="2" />
      {power && (
        <g>
          <rect x="36" y="106" width="70" height="48" rx="8" fill="#728259" stroke="#445a45" strokeWidth="3" />
          <path d="M49 117h43m-43 11h43m-43 11h43" stroke="#b3bf9a" strokeWidth="3" />
          <path d="M106 130h26" stroke="#54665a" strokeWidth="7" />
        </g>
      )}
      <path d="M298 128h84M334 219l15-79h22l14 79Z" fill="#a5a491" stroke="#5d6457" strokeWidth="6" />
      <path d="M330 220h65" stroke="#5d6457" strokeWidth="9" strokeLinecap="round" />
      <circle cx="360" cy="127" r="13" fill="#b1824e" stroke="#735337" strokeWidth="3" />
      {heat > 0 && <circle cx="360" cy="127" r="22" fill="#dc7c39" opacity={Math.min(heat / 75, 0.6)} />}
      <g transform={`translate(224 125) rotate(${angle / radiansPerDegree})`} data-rotor-angle={angle}>
        <circle r="77" fill="#efead4" stroke="#40574e" strokeWidth={heavy ? 25 : 11} />
        <path d="M0-70V70m-70-70H70m-50-50 100 100m-100 0 100-100"
              stroke="#708879" strokeWidth="7" strokeLinecap="round" />
        <circle r="77" fill="none" stroke={`url(#${id})`} strokeWidth={heavy ? 18 : 6} />
        <circle r="16" fill="#b1824e" stroke="#735337" strokeWidth="3" />
        <circle cy="-77" r="6" fill="#e1a665" stroke="#735337" strokeWidth="2" />
      </g>
    </svg>
  </figure>;
}

function rotationDuringPulses(time: number, inertia: number) {
  const part = time % 1;
  const full = Math.floor(time);
  // Fixed comparison: 8 rad/s start and alternating ±3 N·m.
  const plus = Math.min(part, 0.5);
  const minus = Math.max(0, part - 0.5);
  return 8 * time + (full * 0.25 + plus ** 2 / 2 + 0.5 * minus - minus ** 2 / 2) * 3 / inertia;
}

export function FlywheelDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(5000, 3600);
  const seconds = Math.min(4, time / 1000);
  return <div ref={panel} className="lever-demo">
    {[1, 4].map(inertia => (
      <DemoCard key={inertia} title={inertia === 1 ? copy.light : copy.heavy}>
        <Rotor copy={copy} angle={rotationDuringPulses(seconds, inertia)} heavy={inertia === 4} power />
        <dl className="lever-comparison-metrics">
          <div><dt>{copy.variation}</dt><dd>{measure(1.5 / inertia, copy.angularUnit)}</dd></div>
        </dl>
      </DemoCard>
    ))}
  </div>;
}

export function FlywheelExperiment({ copy }: { copy: Copy }) {
  return <MechanicsLab copy={copy} defaults={flywheelDefaults}
    controls={[
      { key: 'rimMass', min: 4, max: 16, step: 2, unit: 'kg' },
      { key: 'pulse', min: 1, max: 4, step: 0.5, unit: 'torqueUnit' },
    ]}
    simulate={simulateFlywheel}
    scene={(settings, frame, labels) => <Rotor copy={labels} angle={frame?.rotation.angle ?? 0}
                                               heavy={settings.rimMass >= 10} power />}
    metrics={(settings, frame) => {
      const inertia = settings.rimMass * 0.25;
      const speed = frame?.rotation.angularVelocity ?? 8;
      return [
        { key: 'speed', value: speed, unit: 'angularUnit' },
        { key: 'variation', value: frame ? Number((frame.maxSpeed - frame.minSpeed).toFixed(8)) : 0, unit: 'angularUnit' },
        { key: 'stored', value: inertia * speed ** 2 / 2, unit: 'joule' },
      ];
    }} />;
}

export function EnergyDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(6500, 5000);
  const seconds = Math.min(6, time / 1000);
  const slower = 8 * Math.exp(-0.4 * seconds);
  return <div ref={panel} className="lever-demo">
    <DemoCard title={copy.unpowered}>
      <Rotor copy={copy} angle={20 * -Math.expm1(-0.4 * seconds)} heat={initialRotorEnergy - slower ** 2} />
      <dl className="lever-comparison-metrics"><div><dt>{copy.stored}</dt><dd>{measure(slower ** 2, copy.joule)}</dd></div></dl>
    </DemoCard>
    <DemoCard title={copy.powered}>
      <Rotor copy={copy} angle={8 * seconds} power heat={6.4 * 8 * seconds} />
      <dl className="lever-comparison-metrics"><div><dt>{copy.stored}</dt><dd>{measure(initialRotorEnergy, copy.joule)}</dd></div></dl>
    </DemoCard>
  </div>;
}

export function EnergyExperiment({ copy }: { copy: Copy }) {
  return <MechanicsLab copy={copy} defaults={energyDefaults}
    controls={[
      { key: 'resistance', min: 0.4, max: 1.4, step: 0.2, unit: 'resistanceUnit' },
      { key: 'motorTorque', min: 0, max: 10, step: 0.2, unit: 'torqueUnit' },
    ]}
    simulate={simulateEnergy}
    scene={(settings, frame, labels) => <Rotor copy={labels} angle={frame?.rotation.angle ?? 0}
                                                power={settings.motorTorque > 0} heat={frame?.heat} />}
    metrics={(_, frame) => [
      { key: 'stored', value: frame?.energy ?? initialRotorEnergy, unit: 'joule' },
      { key: 'workIn', value: frame?.workIn ?? 0, unit: 'joule' },
      { key: 'heat', value: frame?.heat ?? 0, unit: 'joule' },
    ]} />;
}
