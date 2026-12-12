import { useId } from 'react';
import { rotate } from '../../../physics/planar';
import { type Copy } from '../../../format';

const mastX = 211;
const trolleyY = 87;
const pxPerMetre = 14;

type SceneProps = {
  copy: Copy;
  reach: number;
  cableLength: number;
  angle: number;
  showPlumb?: boolean;
  showPads?: boolean;
};

export function CraneScene({ copy, reach, cableLength, angle, showPlumb, showPads }: SceneProps) {
  const id = useId();
  const trolleyX = mastX + reach * pxPerMetre;
  const offset = rotate({ x: 0, y: -cableLength * pxPerMetre }, angle);
  const hookX = trolleyX + offset.x;
  const hookY = trolleyY - offset.y;

  return (
    <figure className="crane-figure">
      <svg viewBox="0 0 690 337" role="img" aria-labelledby={id + '-title'}>
        <title id={id + '-title'}>{copy.diagram}</title>
        <defs>
          <linearGradient id={id + '-steel'} x2="0" y2="100%">
            <stop stopColor="#edba62" />
            <stop offset="1" stopColor="#a66c20" />
          </linearGradient>
          <linearGradient id={id + '-wood'} x2="0" y2="100%">
            <stop stopColor="#cf965c" />
            <stop offset="1" stopColor="#976334" />
          </linearGradient>
          <pattern id={id + '-mast'} width="34" height="32" patternUnits="userSpaceOnUse" x="194" y="105">
            <path d="M0 0H34V32H0Z M0 0 34 32" fill="#ebc68a42" stroke="#a56f2d" strokeWidth="2.5" />
          </pattern>
          <pattern id={id + '-truss'} width="38" height="23" patternUnits="userSpaceOnUse" x="221" y="56">
            <path d="M0 0H38V23H0Z M0 23 19 0 38 23" fill="#eac48750" stroke="#a56f2d" strokeWidth="2" />
          </pattern>
        </defs>

        <path d="M31 307H669 M72 320h106m130 0h195" stroke="#c1bba4" strokeWidth="2" fill="none" />
        {showPads && (
          <path d="M241 302h75v5h-75zM482 302h79v5h-79z" fill="#879589" />
        )}
        <rect x="174" y="295" width="74" height="12" rx="1" fill="#737e74" stroke="#4d5a50" strokeWidth="2" />
        <path d="M194 103h34v192h-34z" fill={`url(#${id}-mast)`} stroke="#815622" strokeWidth="3" />
        <path d="M194 103v192m34-192v192" stroke={`url(#${id}-steel)`} strokeWidth="6" />
        <path d="M96 56h98v23H96z" fill="#d0a259" stroke="#815622" strokeWidth="2" />
        <path d="M98 57l23 20 24-20 24 20 23-20" stroke="#815622" strokeWidth="2" fill="none" />
        <path d="M221 56h383v23H221z" fill={`url(#${id}-truss)`} stroke="#815622" strokeWidth="2" />
        <path d="M94 55h512M94 79h512" stroke={`url(#${id}-steel)`} strokeWidth="5" strokeLinecap="round" />
        <path d="M93 78h34v21H93z M98 99h25v11H98z" fill="#6a736b" stroke="#40504a" strokeWidth="2" />
        <path d="M95 86h30m-30 6h30m-23 13h18" stroke="#b8bdb0" opacity=".65" />
        <path d="M173 51h31v13h-31z" fill="#58695f" stroke="#42564b" strokeWidth="2" />
        <circle cx="180" cy="57" r="3" fill="#bcc5ad" />
        <path d="M194 77h34v25h-34z" fill="#bd8835" stroke="#815622" strokeWidth="2" />
        <path d="M224 80h28l-4 18h-24z" fill="#576f70" stroke="#425855" strokeWidth="2" />
        <path d="M231 83h15l-3 10h-12z" fill="#d3e2d5" />
        <path d="M188 100h47v6h-47z" fill="#6f7464" />

        {showPlumb && <path d={`M${trolleyX} ${trolleyY}v${cableLength * pxPerMetre}`}
                             stroke="#859a8e" strokeWidth="2" strokeDasharray="4 5" />}
        <path d={`M${trolleyX} ${trolleyY} L${hookX} ${hookY}`} stroke="#394a42" strokeWidth="2.4" />
        <g transform={`translate(${trolleyX} 78)`} data-crane-trolley>
          <rect x="-13" y="-3" width="26" height="12" rx="2" fill="#506259" stroke="#374b44" strokeWidth="2" />
          <circle cx="-7" cy="-2" r="4" fill="#344940" />
          <circle cx="7" cy="-2" r="4" fill="#344940" />
          <circle cx="0" cy="7" r="2" fill="#d5ddc2" />
        </g>
        <g transform={`translate(${hookX} ${hookY})`} data-crane-load>
          <path d="M-5-3h10v8l-5 5-5-5z" fill="#d7a148" stroke="#725125" strokeWidth="1.7" />
          <path d="M0 9v4c6 4 6 8 0 9" fill="none" stroke="#384c43" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M0 20 -22 31M0 20l22 11" stroke="#42544a" strokeWidth="1.9" fill="none" />
          <rect x="-26" y="30" width="52" height="33" rx="1" fill={`url(#${id}-wood)`} stroke="#694725" strokeWidth="2" />
          <path d="M-25 41h50m-50 11h50m-42-21 34 31" fill="none" stroke="#694725" strokeWidth="2" />
        </g>
      </svg>
    </figure>
  );
}
