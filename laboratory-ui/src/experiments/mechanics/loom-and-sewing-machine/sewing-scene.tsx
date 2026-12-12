import { useId } from 'react';
import { type Copy } from '../../../format';

const needleX = 142;
const fabricTop = 103;
const fabricBottom = 126;
const bobbinX = 193;
const bobbinY = 181;
const upperThread = '#bf422d';
const lowerThread = '#087669';

function progress(value: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (value - start) / (end - start)));
}

export function SewingScene({ copy, cycles, length, closeUp = false }: {
  copy: Copy; cycles: number; length: number; closeUp?: boolean;
}) {
  const clip = useId();
  const completed = Math.min(7, Math.floor(cycles + 1e-8));
  const phase = cycles - Math.floor(cycles);
  const needleEye = 83 + 72 * progress(phase, 0, .23) - 13 * progress(phase, .23, .42)
    - 59 * progress(phase, .54, .73);
  const open = progress(phase, .27, .53) - progress(phase, .56, .76);
  const spacing = length * 9;
  const feed = progress(phase, .79, .97);
  const offset = feed * spacing;
  const locked = phase >= .74;
  const loopY = 139 + 73 * open;
  const loopRight = 149 + 76 * open;
  const loopSide = 137 + 41 * open;
  const hookAngle = (-155 - progress(phase, .29, .55) * 114 - progress(phase, .55, .81) * 246) * Math.PI / 180;
  const hookX = bobbinX + 30 * Math.cos(hookAngle);
  const hookY = bobbinY + 30 * Math.sin(hookAngle);
  const hookTipX = bobbinX + 30 * Math.cos(hookAngle + .24);
  const hookTipY = bobbinY + 30 * Math.sin(hookAngle + .24);
  const loopStart = Math.max(needleEye, fabricBottom);
  const loop = [
    `M${needleX} ${loopStart}`,
    `C${needleX + 7} ${loopStart + 4} ${loopRight} ${loopSide - 17 * open} ${loopRight} ${loopSide}`,
    `Q${loopRight} ${loopY} ${hookTipX} ${hookTipY}`,
    `C${needleX + 7} ${loopY + 10} ${needleX - 12} ${loopStart + 23} ${needleX} ${loopStart}`,
  ].join(' ');

  return (
    <figure className={closeUp ? 'crane-figure mechanics-detail' : 'crane-figure'}>
      {closeUp && <figcaption>{copy.sewCloseUp}</figcaption>}
      <svg viewBox={closeUp ? '115 89 116 127' : '0 0 360 238'} role="img"
           aria-label={closeUp ? copy.sewCloseUp : copy.sewingDiagram}>
        <defs><clipPath id={clip}><rect x="33" y="95" width="294" height="45" /></clipPath></defs>
        <path d="M109 61V38q0-12 13-12h172q15 0 15 15v153h-21V53H164v8Z"
              fill="#799386" stroke="#476658" strokeWidth="2.5" />
        <rect x="192" y="18" width="28" height="16" rx="3" fill="#d8795b" stroke="#8e392a" strokeWidth="1.5" />
        <path d={`M204 26H167L${needleX} 57V${needleEye}`} fill="none" stroke={upperThread} strokeWidth="3" />
        <path d="M115 60v32h15m-15 0H96" fill="none" stroke="#5d6965" strokeWidth="5" strokeLinecap="round" />
        <path d="M32 126h92m38 0h165" fill="none" stroke="#65736f" strokeWidth="5" />

        <g data-sewing-bobbin>
          <circle cx={bobbinX} cy={bobbinY} r="30" fill="#f3edda" stroke="#bdad90" strokeWidth="1.5" />
          <circle cx={bobbinX} cy={bobbinY} r="21" fill="#c6d9cd" stroke="#497b69" strokeWidth="2" />
          <circle cx={bobbinX} cy={bobbinY} r="7" fill="#4a7669" />
          <path d={`M${bobbinX - 14} ${bobbinY - 10}q14 -9 28 0m-28 19q14 9 28 0`}
                fill="none" stroke={lowerThread} strokeWidth="2.5" />
        </g>
        <path d={`M${bobbinX} ${bobbinY - 20}Q168 149 ${needleX + offset} 124`}
              fill="none" stroke={lowerThread} strokeWidth="3.5" strokeLinecap="round" />
        {open > .01 && (
          <path d={loop} fill="none" stroke={upperThread} strokeWidth="4" strokeLinejoin="round" data-sewing-loop />
        )}
        <path d={`M${hookX} ${hookY}Q${bobbinX + 34 * Math.cos(hookAngle + .22)} ${bobbinY + 34 * Math.sin(hookAngle + .22)} ${hookTipX} ${hookTipY}`}
              fill="none" stroke="#424c4a" strokeWidth="5" strokeLinecap="round" data-sewing-hook />

        <g clipPath={`url(#${clip})`} data-stitch-count={completed}>
          <g transform={`translate(${offset} 0)`}>
            <rect x="-25" y={fabricTop} width="390" height="12" rx="2" fill="#dfa66e" stroke="#996942" />
            <rect x="-25" y="115" width="390" height="11" rx="2" fill="#ebca91" stroke="#996942" />
            {Array.from({ length: 22 }, (_, index) => (
              <path key={index} d={`M${index * 17 - 10} 106v6m4 6v5`} stroke="#93694a" strokeOpacity=".5" strokeWidth="1.4" />
            ))}
            {Array.from({ length: completed + (locked ? 1 : 0) }, (_, index) => {
              const x = needleX + (index + (locked ? 0 : 1)) * spacing;
              return (
                <g key={index} strokeWidth="3" strokeLinecap="round" fill="none">
                  <path d={`M${x} 124h${spacing}M${x} 124q-5 -7 0 -7`} stroke={lowerThread} />
                  <path d={`M${x} 104h${spacing}M${x} 104v12q5 7 0 7`} stroke={upperThread} />
                </g>
              );
            })}
          </g>
        </g>
        <path d={`M${needleX} ${needleEye - 31}v34l-2-3`} fill="none" stroke="#424c4a" strokeWidth="4" strokeLinecap="round" />
        <circle cx={needleX} cy={needleEye - 1} r="2" fill={upperThread} />
        {phase >= .79 && <path d="M249 146h43m-7-6 7 6-7 6" fill="none" stroke="#72573c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
        <path d={`M${187 + offset * .35} 133h25m-23 0 3-4 3 4 3-4 3 4 3-4 3 4`} fill="none"
              stroke="#526963" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </figure>
  );
}
