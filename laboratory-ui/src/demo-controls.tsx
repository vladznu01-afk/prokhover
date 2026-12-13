import type { Copy } from './format';
import type { useVisibleLoop } from './use-visible-loop';

export function DemoControls({ player, copy }: { player: ReturnType<typeof useVisibleLoop>; copy: Copy }) {
  return <div className="demo-controls">
    <button type="button" onClick={player.ended ? player.restart : player.toggle}>
      {player.ended ? copy.replayDemo : player.paused ? copy.resumeDemo : copy.pauseDemo}
    </button>
    <button type="button" aria-pressed={player.slow} onClick={player.toggleSpeed}>{copy.slowDemo}</button>
    {!player.ended && <button type="button" onClick={player.restart}>{copy.replayDemo}</button>}
  </div>;
}
