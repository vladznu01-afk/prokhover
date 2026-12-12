import type { Playback } from '../../../physics/use-playback';
import { useMemo } from 'react';
import { LeverScene } from './lever-scene';
import { measure, type Copy } from '../../../format';
import { useVisibleLoop } from '../../../use-visible-loop';
import { handStep, liftingSetup, leverForces, simulateLever, standardLever, verticalTravelCm, type LeverFrame, type LeverInputs } from './model';
import { radiansPerDegree } from '../../../physics/planar';
import { MechanicsLab } from '../../../mechanics-lab';
import type { LabProps } from '../../../challenge';

const comparisonArms = [0.5, 1];
const maxComparisonForce = leverForces({ ...standardLever, effortArm: comparisonArms[0] }).balanceForce;
const comparisonLiftCm = 16;
const comparisonAngle = Math.asin(comparisonLiftCm / (100 * standardLever.loadArm)) * 180 / Math.PI;
const maxComparisonTravel = verticalTravelCm(comparisonArms[1], comparisonAngle);

export function Demo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(4400, 1200);
  // Rise, hold for comparison, return, then briefly rest at horizontal.
  const progress = Math.max(0, Math.min(1, time / 950, (3950 - time) / 950));
  const angle = comparisonAngle * progress ** 2 * (3 - 2 * progress);

  return (
    <div className="lever-demo" ref={panel}>
      {comparisonArms.map(effortArm => {
        const inputs = { ...standardLever, effortArm };
        const { balanceForce } = leverForces(inputs);
        const travel = verticalTravelCm(effortArm, angle);
        const fullTravel = verticalTravelCm(effortArm, comparisonAngle);
        const distance = measure(effortArm, copy.metre);
        const title = copy.pushAt.replace('{distance}', distance);

        return (
          <section className="lever-comparison" key={effortArm}>
            <h3>{title}</h3>
            <LeverScene inputs={{ ...inputs, appliedForce: balanceForce }} angle={angle} copy={copy}
                        showTravel showLegend={false} />
            <dl className="lever-comparison-metrics">
              <div>
                <dt>{copy.needed}</dt><dd>{measure(balanceForce, copy.newton)}</dd>
                <span aria-hidden="true" className="lever-meter">
                  <span style={{ width: `${100 * balanceForce / maxComparisonForce}%` }} />
                </span>
              </div>
              <div>
                <dt>{copy.travel}</dt><dd>{measure(Math.round(fullTravel), copy.centimetre)}</dd>
                <span aria-hidden="true" className="lever-meter lever-meter-travel">
                  <span style={{ width: `${100 * travel / maxComparisonTravel}%` }} />
                </span>
              </div>
            </dl>
          </section>
        );
      })}
    </div>
  );
}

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

export function Lab({ copy, challenges }: LabProps) {
  return <MechanicsLab copy={copy} defaults={standardLever} guidedDefaults={liftingSetup} controls={controls} challenges={challenges}
    simulate={(inputs, guided) => simulateLever(inputs, guided)} speed={0.65}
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
