import { hillGears, hillDistance, bicycleTransmission, simulateBicycle, standardBicycle, type BicycleInputs } from './model';
import { measure, type Copy } from '../../../format';
import { MechanicsLab } from '../../../mechanics-lab';
import type { LabProps } from '../../../challenge';
import { ToothedWheel } from '../../../toothed-wheel';
import { useVisibleLoop } from '../../../use-visible-loop';

const rearX = 129;
const chainringX = 301;
const axleY = 166;

function Wheel({ centre, rotation }: { centre: number; rotation: number }) {
  return (
    <g transform={`translate(${centre} ${axleY}) rotate(${rotation})`}>
      <circle r="82" fill="#fbf4dd" stroke="#394640" strokeWidth="8" />
      <circle r="75" fill="none" stroke="#929386" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, index) => (
        <path key={index} d="M0-73V73" transform={`rotate(${index * 22.5})`} stroke="#9c9b82" strokeWidth="1.35" />
      ))}
      <circle r="7" fill="#536259" />
      <circle cy="-73" r="5.5" fill="#ad4e30" />
    </g>
  );
}

function BicycleScene({ inputs, turns, copy }: { inputs: BicycleInputs; turns: number; copy: Copy }) {
  const { ratio } = bicycleTransmission(inputs);
  const frontR = inputs.front * 0.8;
  const rearR = inputs.rear * 0.8;
  const sine = (rearR - frontR) / (chainringX - rearX);
  const cosine = Math.sqrt(1 - sine ** 2);
  const left = rearX + rearR * sine;
  const right = chainringX + frontR * sine;
  const chainLength = 2 * (chainringX - rearX) * cosine +
    frontR * (Math.PI - 2 * Math.asin(sine)) + rearR * (Math.PI + 2 * Math.asin(sine));
  const linkProgress = turns * 2 * Math.PI * frontR / chainLength;
  const chain = `M${left} ${axleY - rearR * cosine}
      L${right} ${axleY - frontR * cosine} A${frontR} ${frontR} 0 ${frontR > rearR ? 1 : 0} 1 ${right} ${axleY + frontR * cosine}
      L${left} ${axleY + rearR * cosine} A${rearR} ${rearR} 0 ${rearR > frontR ? 1 : 0} 1 ${left} ${axleY - rearR * cosine}`;

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 655 267" role="img" aria-label={copy.diagram}>
        <path d="M25 252H626" stroke="#ccc1a8" strokeWidth="2" />
        <Wheel centre={rearX} rotation={turns * ratio * 360} />
        <Wheel centre={521} rotation={turns * ratio * 360} />
        <path d="M129 166 248 55 301 166 441 69 248 55 129 166H301 M441 69 521 166"
              stroke="#2d4d40" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M129 166 248 55 301 166 441 69 248 55" stroke="#7ea08a" strokeWidth="2.7" fill="none" />
        <path d="M248 55 240 31m201 38-9-33 42-16 21 3" stroke="#57665d" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M211 30q15-9 48-5l12 5q-29 9-52 8z" fill="#473e33" />
        <g transform={`translate(${rearX} ${axleY}) rotate(${turns * ratio * 360})`} data-bike-wheel-turns={turns * ratio}>
          <ToothedWheel radius={rearR} teeth={inputs.rear} fill="#bcb49a" />
        </g>
        <g transform={`translate(${chainringX} ${axleY}) rotate(${turns * 360})`} data-bike-crank-turns={turns}>
          <ToothedWheel radius={frontR} teeth={inputs.front} fill="#d0a259" />
          <path d="M-29-32 29 32" stroke="#3b5146" strokeWidth="5" strokeLinecap="round" />
          {[-1, 1].map(side => (
            <path key={side} d="M-9 0H9" transform={`translate(${side * 29} ${side * 32}) rotate(${-turns * 360})`}
                  stroke={side === 1 ? '#3b5146' : '#697c70'} strokeWidth="5" strokeLinecap="round" />
          ))}
        </g>
        <path d={chain} fill="none" stroke="#625945" strokeWidth="5" />
        <path d={chain} fill="none" stroke="#ead3a2" strokeWidth="2.5" strokeDasharray="4 4"
              strokeDashoffset={-turns * 2 * Math.PI * frontR} />
        <path d={chain} fill="none" stroke="#b94c25" strokeWidth="8" strokeLinecap="round"
              pathLength="1" strokeDasharray=".001 .999" strokeDashoffset={-linkProgress} />
      </svg>
    </figure>
  );
}

export function Demo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(6000, 4800);
  const pedalTurns = Math.max(0, (time - 400) / 1900);
  return (
    <div className="lever-demo" ref={panel}>
      {hillGears.map(({ inputs, distancePerTurn, torqueMultiplier }, index) => {
        const turns = Math.min(pedalTurns, hillDistance / distancePerTurn);
        const effort = 100 * hillGears[0].torqueMultiplier / torqueMultiplier;
        const travelled = turns * distancePerTurn;
        return (
          <section className="lever-comparison" key={inputs.rear}>
            <h3>{index === 0 ? copy.high : copy.low}</h3>
            <BicycleScene copy={copy} inputs={inputs} turns={turns} />
            <dl className="lever-comparison-metrics">
              <div><dt>{copy.pedalTurns}</dt><dd>{measure(turns, copy.turns)}</dd></div>
              <div>
                <dt>{copy.travelled}</dt><dd>{measure(travelled, copy.metre)}</dd>
                <span className="lever-meter lever-meter-travel" aria-hidden="true">
                  <span style={{ width: `${100 * travelled / hillDistance}%` }} />
                </span>
              </div>
              <div>
                <dt>{copy.pedalEffort}</dt><dd>{measure(effort, '%')}</dd>
                <span className="lever-meter" aria-hidden="true">
                  <span style={{ width: `${effort}%` }} />
                </span>
              </div>
            </dl>
          </section>
        );
      })}
    </div>
  );
}

export function Lab({ copy, challenges }: LabProps) {
  const controls = [
    { key: 'front', min: 24, max: 52, step: 2, unit: 'teeth' },
    { key: 'rear', min: 12, max: 36, step: 2, unit: 'teeth' },
    { key: 'cadence', min: 40, max: 110, step: 5, unit: 'rpm' },
  ] as const;

  return <MechanicsLab copy={copy} defaults={standardBicycle} controls={controls} challenges={challenges}
    simulate={simulateBicycle} speed={0.65}
    scene={(inputs, turns) => <BicycleScene inputs={inputs} turns={turns ?? 0} copy={copy} />}
    metrics={inputs => {
      const { ratio, distancePerTurn, speed, torqueMultiplier } = bicycleTransmission(inputs);
      return [
        { key: 'ratio', value: ratio, unit: 'turns' },
        { key: 'distance', value: distancePerTurn, unit: 'metre' },
        { key: 'speed', value: speed, unit: 'speedUnit' },
        { key: 'torqueMultiplier', value: torqueMultiplier, unit: 'times' },
      ];
    }} />;
}
