import { type Copy } from '../../../format';

const warpPositions = Array.from({ length: 12 }, (_, index) => 77 + index * 19);
const left = 54;
const right = 309;
const fabricEdge = 175;
const pickSpacing = 10;
const warpColor = '#2c6579';
const weftColor = '#a64b2a';

export function LoomScene({ copy, pick, phase }: { copy: Copy; pick: number; phase: number }) {
  const reverse = pick % 2 !== 0;
  const from = reverse ? right : left;
  const to = reverse ? left : right;
  const across = Math.max(0, Math.min(1, (phase - .2) / .32));
  const beat = Math.max(0, Math.min(1, (phase - .56) / .21));
  const opening = Math.max(0, Math.min(1, phase / .15, (1 - phase) / .22));
  const shuttleX = from + (to - from) * across;
  const reedY = 87 + (fabricEdge - 94) * beat;
  const weftY = 97 + (fabricEdge - 97) * beat;

  const lifted = (index: number) => index % 2 === pick % 2;
  const weaveRows = Array.from({ length: 4 }, (_, row) => ({
    y: fabricEdge + (row + beat) * pickSpacing,
    parity: Math.abs(pick - row - 1) % 2,
  }));

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 360 307" role="img" aria-label={copy.loomDiagram}>
        <path d="M37 24H325M37 228H325" stroke="#75553c" strokeWidth="13" strokeLinecap="round" />
        <path d="M40 23H323M40 226H323" stroke="#b48b60" strokeWidth="3" strokeLinecap="round" />
        <rect x="69" y={fabricEdge} width="225"
              height={228 - fabricEdge} fill="#e1cf9f" />
        <path d="M54 97H309" stroke="#c1b895" strokeWidth="1.5" strokeDasharray="4 5" />
        {warpPositions.map((x, index) => (
          <path key={x} d={`M${x} 30L${x + (lifted(index) ? -3 : 3) * opening} 96L${x} ${fabricEdge}V223`}
                fill="none" stroke={warpColor} strokeOpacity={lifted(index) ? 1 : .47} strokeWidth="3.5" />
        ))}
        <g fill="none" stroke={weftColor} strokeWidth="4.5">
          {weaveRows.map(({ y }) => <path key={y} d={`M69 ${y}H294`} />)}
          <path d={`M${from} ${weftY}H${shuttleX}`} strokeWidth="5.5" data-loom-weft />
        </g>
        <g transform={`translate(${shuttleX} 97) scale(${reverse ? -1 : 1} 1)`} data-textile-shuttle>
          <path d="M-25 0-13-8H12L25 0 12 8H-13Z" fill="#6c452d" stroke="#4b3529" strokeWidth="1.5" />
          <rect x="-12" y="-3" width="21" height="6" rx="3" fill="#ea9a55" />
        </g>
        {warpPositions.map((x, index) => (
          <g key={x} fill="none" stroke={warpColor} strokeWidth="4.5" strokeLinecap="round">
            {weaveRows.filter(({ parity }) => parity === index % 2).map(({ y }) => (
              <path key={y} d={`M${x} ${y - 3.4}v6.8`} />
            ))}
            {lifted(index) && (
              <path d={`M${x - 3 * opening} 87V101L${x} ${fabricEdge + 4}`}
                    strokeWidth="4" data-loom-raised-thread />
            )}
          </g>
        ))}
        <g transform={`translate(0 ${reedY})`} data-loom-reed>
          <path d="M65 0H296" stroke="#af8745" strokeWidth="6" strokeLinecap="round" />
          <path d="M65-5H296" stroke="#765534" strokeWidth="2" strokeLinecap="round" />
          {warpPositions.map(x => <path key={x} d={`M${x + 7} -5v8`} stroke="#694d34" strokeWidth="1.4" />)}
        </g>
        <rect x="36" y="243" width="290" height="43" rx="6" fill="#efe6cd" stroke="#dacaa6" />
        <path d="M53 264H309" stroke="#9e8d6a" strokeDasharray="4 5" />
        {warpPositions.map((x, index) => (
          <circle key={x} cx={x} cy={264 + (lifted(index) ? -13 : 13) * opening}
                  r="3.5" fill={warpColor} data-loom-end-on-thread />
        ))}
        <ellipse cx={shuttleX} cy="264" rx="12" ry="3.5" fill={weftColor} />
        <text x="181" y="300" textAnchor="middle" fill="#5a4835" fontSize="12"
              fontFamily="system-ui, sans-serif">{copy.loomEndView}</text>
      </svg>
    </figure>
  );
}
