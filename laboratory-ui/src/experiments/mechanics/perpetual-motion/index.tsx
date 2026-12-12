import type { LabProps } from '../../../challenge';
import { measure, type Copy } from '../../../format';
import { DemoCard, MechanicsLab } from '../../../mechanics-lab';
import { energyDefaults, initialRotorEnergy, simulateEnergy } from './model';
import { PerpetualIdeas } from './perpetual-ideas';
import { radiansPerDegree } from '../../../physics/planar';
import { useVisibleLoop } from '../../../use-visible-loop';

function Bench({ copy, angle, powered, heat }: {
  copy: Copy; angle: number; powered: boolean; heat: number;
}) {
  return (
    <figure className="crane-figure energy-bench">
      <svg viewBox="0 0 360 232" role="img" aria-label={powered ? copy.diagramPowered : copy.diagram}>
        <rect x="35" y="188" width="286" height="11" rx="3" fill="#77786d" />
        <path d="M75 132H254" stroke="#51605d" strokeWidth="13" />
        <path d="M75 129H254" stroke="#abb4ad" strokeWidth="3" />
        {powered && (
          <g data-energy-motor>
            <path d="M48 143q-21 0-22 13h-7" fill="none" stroke="#424c46" strokeWidth="4" />
            <path d="M14 156H8m6 5H8" stroke="#424c46" strokeWidth="2" />
            <rect x="13" y="152" width="8" height="12" rx="2" fill="#424c46" />
            <path d="M55 158v29h44v-29" fill="#677a70" stroke="#465b52" strokeWidth="2" />
            <rect x="44" y="112" width="67" height="50" rx="13" fill="#597d72" stroke="#3b584e" strokeWidth="2.5" />
            <path d="M54 120h43m-43 8h43m-43 8h43m-43 8h43m-43 8h43" stroke="#91aaa0" strokeWidth="2.5" />
            <ellipse cx="106" cy="137" rx="9" ry="24" fill="#789990" stroke="#3b584e" strokeWidth="2" />
          </g>
        )}
        <path d="M139 188l10-53a18 18 0 0 1 36 0l11 53Z" fill="#7e8d80" stroke="#525d50" strokeWidth="2" />
        <path d="M136 187h64" stroke="#525d50" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="177" cy="132" rx="12" ry="18" fill="#6d7569" />
        <ellipse cx="177" cy="132" rx="10" ry="15" fill="#b56634" opacity={Math.min(heat / 40, .9)} />
        <path d="M176 132h52" stroke="#51605d" strokeWidth="11" />
        <path d="M176 129h52" stroke="#abb4ad" strokeWidth="3" />
        <ellipse cx="241" cy="132" rx="35" ry="48" fill="#5b6b66" stroke="#394a43" strokeWidth="2" />
        <g transform={`translate(251 132) scale(.73 1) rotate(${angle / radiansPerDegree})`} data-rotor-angle={angle}>
          <circle r="48" fill="#a5b0a7" stroke="#3e544b" strokeWidth="3" />
          <circle r="39" fill="none" stroke="#d4d7cb" strokeWidth="1.5" />
          <path d="M0-40v-7" stroke="#ae4c23" strokeWidth="8" strokeLinecap="round" />
        </g>
        <ellipse cx="251" cy="132" rx="9" ry="12" fill="#d2d7cd" stroke="#52605a" strokeWidth="2" />
        <g fill="#342e25" stroke="#746854" strokeWidth="1.25" textAnchor="middle"
           fontFamily="system-ui, sans-serif" fontSize="13" fontWeight="650">
          {powered && <><path d="M76 84v22" /><text x="76" y="77" stroke="none">{copy.partMotor}</text></>}
          <path d="M158 57v53M255 64v14M202 155v-16" />
          <text x="158" y="49" stroke="none">{copy.partBearing}</text>
          <text x="255" y="57" stroke="none">{copy.partWheel}</text>
          <text x="202" y="170" stroke="none">{copy.partShaft}</text>
        </g>
      </svg>
    </figure>
  );
}

function BenchComparison({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(8000, 5450);
  const seconds = Math.min(6, time / 1000);
  const slowingEnergy = initialRotorEnergy * Math.exp(-0.8 * seconds);
  return (
    <div ref={panel} className="lever-demo energy-bench-comparison">
      <DemoCard title={copy.unpowered}>
        <Bench copy={copy} angle={20 * -Math.expm1(-.4 * seconds)} powered={false}
               heat={initialRotorEnergy - slowingEnergy} />
        <dl className="lever-comparison-metrics">
          <div><dt>{copy.stored}</dt><dd>{measure(slowingEnergy, copy.joule)}</dd></div>
          <div><dt>{copy.workIn}</dt><dd>{measure(0, copy.joule)}</dd></div>
        </dl>
      </DemoCard>
      <DemoCard title={copy.powered}>
        <Bench copy={copy} angle={8 * seconds} powered heat={6.4 * 8 * seconds} />
        <dl className="lever-comparison-metrics">
          <div><dt>{copy.stored}</dt><dd>{measure(initialRotorEnergy, copy.joule)}</dd></div>
          <div><dt>{copy.workIn}</dt><dd>{measure(6.4 * 8 * seconds, copy.joule)}</dd></div>
        </dl>
      </DemoCard>
    </div>
  );
}

export function Demo({ copy }: { copy: Copy }) {
  return <>
    <BenchComparison copy={copy} />
    <PerpetualIdeas copy={copy} />
  </>;
}

function EnergyBudget({ copy, work, stored, heat }: { copy: Copy; work: number; stored: number; heat: number }) {
  const total = initialRotorEnergy + work;
  const rows = [
    { label: copy.totalIn, parts: [{ name: copy.initialEnergy, value: initialRotorEnergy, kind: 'initial' },
                                  { name: copy.workIn, value: work, kind: 'work' }] },
    { label: copy.totalOut, parts: [{ name: copy.stored, value: stored, kind: 'stored' },
                                   { name: copy.heat, value: heat, kind: 'heat' }] },
  ];
  return <div className="energy-budget" data-energy-budget>
    {rows.map(({ label, parts }) => <div key={label}>
      <p><strong>{label}</strong> · {measure(total, copy.joule)}</p>
      <div className="energy-budget-bar" aria-hidden="true">
        {parts.map(({ kind, value }) =>
          <span key={kind} data-energy-kind={kind} style={{ width: `${100 * value / total}%` }} />)}
      </div>
      <p className="energy-budget-key">{parts.map(({ kind, name, value }) => (
        <span key={kind}><i data-energy-kind={kind} aria-hidden="true" />{name} <strong>{measure(value, copy.joule)}</strong></span>
      ))}</p>
    </div>)}
  </div>;
}

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab challenges={challenges} copy={copy} defaults={energyDefaults}
    controls={[
      { key: 'resistance', min: 0, max: 1.4, step: 0.2, unit: 'resistanceUnit' },
      { key: 'motorTorque', min: 0, max: 10, step: 0.2, unit: 'torqueUnit' },
    ]}
    simulate={simulateEnergy}
    scene={(settings, frame, labels) => (
      <div>
        <Bench copy={labels} angle={frame?.rotation.angle ?? 0}
               powered={settings.motorTorque > 0} heat={frame?.heat ?? 0} />
        <EnergyBudget copy={labels} work={frame?.workIn ?? 0}
                      stored={frame?.energy ?? initialRotorEnergy} heat={frame?.heat ?? 0} />
      </div>
    )}
    metrics={(_, frame) => [
      { key: 'stored', value: frame?.energy ?? initialRotorEnergy, unit: 'joule' },
      { key: 'workIn', value: frame?.workIn ?? 0, unit: 'joule' },
      { key: 'heat', value: frame?.heat ?? 0, unit: 'joule' },
    ]} />;
}
