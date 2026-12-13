import { type ReactNode } from 'react';
import { type Copy } from '../../../format';
import { DemoCard } from '../../../mechanics-lab';
import { DemoControls } from '../../../demo-controls';
import { useVisibleLoop } from '../../../use-visible-loop';

function Idea({ progress, title, diagram, promise, catchText, draw }: {
  progress: number; title: string; diagram: string; promise: string; catchText: string;
  draw: (progress: number) => ReactNode;
}) {
  return (
    <DemoCard title={title}>
      <div className="energy-idea" data-perpetual-idea>
        <figure className="crane-figure">
          <svg viewBox="0 0 310 176" role="img" aria-label={diagram}>{draw(progress)}</svg>
        </figure>
        <p>{promise}</p>
        <p><strong>{catchText}</strong></p>
      </div>
    </DemoCard>
  );
}

function WeightWheel({ progress }: { progress: number }) {
  // Follow one weight through its descent. The dashed half is the required return.
  const angle = 180 * (1 - (1 - progress) ** 2);
  return <>
    <path d="M75 157h157m-114 0 22-62h31l21 62" fill="#b9af91" stroke="#766a50" strokeWidth="2" />
    <circle cx="155" cy="80" r="52" fill="#f3e7cb" stroke="#5d6960" strokeWidth="5" />
    <g transform={`rotate(${angle} 155 80)`}>
      <path d="M110 80h90m-45-45v90m-32-77 64 64m0-64-64 64" stroke="#869083" strokeWidth="4" />
      <circle cx="155" cy="28" r="9" fill="#a9572d" stroke="#7b4025" strokeWidth="2" />
    </g>
    <circle cx="155" cy="80" r="6" fill="#5b655b" />
    <path d="M155 15a65 65 0 0 1 0 130m11-6-11 6 11 5" fill="none" stroke="#a9572d" strokeWidth="2.5" />
    <path d="M155 145a65 65 0 0 1 0-130m-11-5 11 5-11 6" fill="none"
          stroke="#596f62" strokeWidth="2.5" strokeDasharray="5 4" />
  </>;
}

function MagnetRamp({ progress }: { progress: number }) {
  const x = 70 + 140 * progress ** 2;
  const y = 150 - (x - 51) * 53 / 174 - 13;
  return <>
    <path d="M51 150l174-53v14L51 163Z" fill="#ac9069" stroke="#76583b" strokeWidth="2" />
    <path d="M222 69h41v40h-41Z" fill="#7b5448" stroke="#5d4742" strokeWidth="2" />
    <path d="M222 69h18v40h-18Z" fill="#ac5741" />
    <path d="M239 77v24" stroke="#e0aa88" strokeWidth="1.5" />
    <circle cx={x} cy={y} r="12" fill="#8b9b9b" stroke="#4a605b" strokeWidth="2" />
    <circle cx={x - 3} cy={y - 4} r="3" fill="#ccd6cc" />
    <path d="M88 94l97-27m-13-3 13 3-10 9" fill="none" stroke="#a9572d" strokeWidth="2.5" />
    <path d="M185 54 88 81m12 4-12-4 9-9" fill="none" stroke="#596f62" strokeWidth="2.5" strokeDasharray="5 4" />
  </>;
}

function WaterLoop({ progress }: { progress: number }) {
  const depth = 23 * (1 - progress);
  const received = 23 * 128 / 177 * progress;
  return <>
    <path d="M59 38v25h130v-25M48 132v32h181v-32" fill="#ece3cd" stroke="#6d6c5a" strokeWidth="3" />
    <path d={`M60 ${63 - depth}h128v${depth}H60Z`} fill="#6593a3" />
    <path d={`M50 ${157 - received}h177v${5 + received}H50Z`} fill="#6593a3" />
    <path d="M229 147h25V51h-65" fill="none" stroke="#5d7169" strokeWidth="4" strokeDasharray="5 4" />
    <path d="M246 107l16 16m0-16-16 16" stroke="#a74d30" strokeWidth="3" />
    <g transform={`translate(145 113) rotate(${340 * (1 - (1 - progress) ** 2)})`}>
      <circle r="24" fill="#c5a576" stroke="#7f623e" strokeWidth="3" />
      <path d="M0-22v44m-22-22h44m-38-16 32 32m0-32-32 32" stroke="#7f623e" strokeWidth="3" />
      <circle r="5" fill="#7f623e" />
    </g>
    <path d="M163 62q0 11-2 17v17" fill="none" stroke="#6593a3" strokeWidth={8 * Math.sqrt(1 - progress)} />
  </>;
}

export function PerpetualIdeas({ copy }: { copy: Copy }) {
  const player = useVisibleLoop(6000, 6000, true);
  const progress = player.time / 6000;
  return (
    <section className="energy-ideas" ref={player.panel}>
      <h3>{copy.ideasTitle}</h3>
      <DemoControls player={player} copy={copy} />
      <div className="energy-idea-grid">
        <Idea progress={progress} title={copy.weightTitle} diagram={copy.weightDiagram} promise={copy.weightPromise}
              catchText={copy.weightCatch} draw={progress => <WeightWheel progress={progress} />} />
        <Idea progress={progress} title={copy.magnetTitle} diagram={copy.magnetDiagram} promise={copy.magnetPromise}
              catchText={copy.magnetCatch} draw={progress => <MagnetRamp progress={progress} />} />
        <Idea progress={progress} title={copy.waterTitle} diagram={copy.waterDiagram} promise={copy.waterPromise}
              catchText={copy.waterCatch} draw={progress => <WaterLoop progress={progress} />} />
      </div>
    </section>
  );
}
