import { type Copy } from './format';
import { LoomScene } from './loom-scene';
import { DemoCard, MechanicsLab } from './mechanics-lab';
import { sewingDefaults, stitching, timedRun } from './mechanics-models';
import { SewingScene } from './sewing-scene';
import { useVisibleLoop } from './use-visible-loop';

const loomStages = ['loomOpen', 'loomPass', 'loomPack', 'loomSwap'];
const sewingStages = ['sewPierce', 'sewCatch', 'sewTighten', 'sewFeed'];

function StageGuide({ copy, stages, stage }: { copy: Copy; stages: string[]; stage: number }) {
  return <>
    <ol className="textile-stages">
      {stages.map((key, index) => (
        <li key={key} aria-current={index === stage ? 'step' : undefined}>{copy[key]}</li>
      ))}
    </ol>
    <p className="textile-step-detail">{copy[stages[stage] + 'Detail']}</p>
  </>;
}

function WeavingDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(10400, 2210);
  const progress = time / 5200;
  const pick = Math.floor(progress);
  const phase = progress - pick;
  const stage = phase < .2 ? 0 : phase < .56 ? 1 : phase < .79 ? 2 : 3;
  return <DemoCard title={copy.weave}>
    <div ref={panel} className="textile-scene">
      <LoomScene copy={copy} pick={pick} phase={phase} />
      <ul className="textile-key">
        <li className="textile-warp">{copy.warpThread}</li>
        <li className="textile-weft">{copy.weftThread}</li>
      </ul>
      <StageGuide copy={copy} stages={loomStages} stage={stage} />
    </div>
  </DemoCard>;
}

function StitchingDemo({ copy }: { copy: Copy }) {
  const { panel, time } = useVisibleLoop(12000, 9350);
  const cycles = time / 6000;
  const phase = cycles % 1;
  const stage = phase < .24 ? 0 : phase < .56 ? 1 : phase < .78 ? 2 : 3;
  return <DemoCard title={copy.sew}>
    <div ref={panel} className="textile-scene">
      <SewingScene copy={copy} cycles={cycles + 2} length={3} />
      <ul className="textile-key">
        <li className="textile-upper">{copy.upperThread}</li>
        <li className="textile-lower">{copy.lowerThread}</li>
      </ul>
      <StageGuide copy={copy} stages={sewingStages} stage={stage} />
    </div>
  </DemoCard>;
}

export function TextileDemo({ copy }: { copy: Copy }) {
  return <div className="textile-demo">
    <WeavingDemo copy={copy} />
    <StitchingDemo copy={copy} />
  </div>;
}

export function TextileExperiment({ copy }: { copy: Copy }) {
  return <MechanicsLab copy={copy} defaults={sewingDefaults}
    controls={[
      { key: 'stitchLength', min: 2, max: 6, step: 0.5, unit: 'mm' },
      { key: 'stitchesPerMinute', min: 30, max: 120, step: 10, unit: 'perMinute' },
    ]}
    simulate={settings => timedRun(7 * 60 / settings.stitchesPerMinute)}
    scene={(settings, time, labels) => (
      <SewingScene copy={labels} cycles={(time ?? 0) * settings.stitchesPerMinute / 60} length={settings.stitchLength} />
    )}
    metrics={settings => {
      const result = stitching(settings);
      return [
        { key: 'density', value: result.density, unit: 'stitches' },
        { key: 'feed', value: result.feed, unit: 'feedUnit' },
      ];
    }} />;
}
