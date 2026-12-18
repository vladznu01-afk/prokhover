import type { Playback } from '../../../physics/use-playback';
import { useMemo } from 'react';
import { LeverScene } from './lever-scene';
import { measure, type Copy } from '../../../format';
import { handStep, liftingSetup, leverForces, simulateLever, type LeverFrame, type LeverInputs } from './model';
import { radiansPerDegree } from '../../../physics/planar';
import { MechanicsLab } from '../../../mechanics-lab';
import type { LabProps } from '../../../challenge';

const controls = [
  { key: 'loadWeight', min: 20, max: 200, step: 5, unit: 'newton' },
  { key: 'loadArm', min: 0.25, max: 1.5, step: 0.05, unit: 'metre' },
  { key: 'effortArm', min: 0.25, max: 1.5, step: handStep, unit: 'metre' },
  { key: 'appliedForce', min: 0, max: 250, step: 5, unit: 'newton' },
] as const;

function LeverRun({ inputs, copy, playback }: { inputs: LeverInputs; copy: Copy; playback?: Playback<LeverFrame> }) {
  const simulation = playback?.simulation;
  const frame = playback && simulation?.frames[playback.index];
  const extent = useMemo(() => {
    const points = simulation?.frames.map(state => state.stone.position) ?? [];
    return {
      minX: Math.min(0, ...points.map(point => point.x)),
      maxX: Math.max(0, ...points.map(point => point.x)),
      maxY: Math.max(0, ...points.map(point => point.y)),
    };
  }, [simulation]);
  const detached = frame?.phase === 'airborne' || frame?.phase === 'landed';
  const trail = detached && playback && simulation
    ? simulation.frames.slice(0, playback.index + 1)
      .filter((state, index) => state.launchSpeed > 0 && (index % 4 === 0 || index === playback.index))
      .map(state => state.stone.position)
    : [];
  return <LeverScene inputs={inputs} angle={-(frame?.rotation.angle ?? 0) / radiansPerDegree} copy={copy}
                     flight={{ extent, stone: detached ? frame.stone.position : undefined, trail }} />;
}

export function Lab({ copy, challenges, demo }: LabProps) {
  return <MechanicsLab demo={demo} copy={copy} defaults={demo ? { ...liftingSetup, effortArm: 1.25 } : liftingSetup} controls={controls} challenges={challenges}
    simulate={inputs => simulateLever(inputs, !demo)} speed={demo ? 0.3 : 0.65}
    scene={(inputs, _, labels, playback) => <LeverRun inputs={inputs} copy={labels} playback={playback} />}
    metrics={inputs => {
      const forces = leverForces(inputs);
      return [
        { key: 'loadTorque', value: forces.loadTorque, unit: 'torque' },
        { key: 'effortTorque', value: forces.effortTorque, unit: 'torque' },
        { key: 'needed', value: forces.balanceForce, unit: 'newton' },
      ];
    }}
    details={(inputs, frame) => <>
      <p className="lever-result" role="status">{frame?.phase === 'airborne' ? copy.airborne
        : frame?.phase === 'landed' ? copy.landed : copy[leverForces(inputs).outcome]}</p>
      {!!frame?.launchSpeed && <p className="lever-telemetry">
        {copy.launchSpeed} <strong>{measure(frame.launchSpeed, copy.speedUnit)}</strong>
      </p>}
    </>} />;
}
