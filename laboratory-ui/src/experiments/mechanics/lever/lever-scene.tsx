import { useId } from 'react';
import { handStep, leverGeometry, type LeverInputs } from './model';
import type { Point } from '../../../physics/planar';

import type { Copy } from '../../../format';

const pivotX = 310;
const pivotY = 143;
const pixelsPerMetre = 140;

type FlightView = {
  extent: { minX: number; maxX: number; maxY: number };
  stone?: Point;
  trail: Point[];
};

function stoneTransform({ x, y }: Point) {
  return `translate(${x * pixelsPerMetre} ${(leverGeometry.stoneRadius - y) * pixelsPerMetre})`;
}

function Rock({ gradient }: { gradient: string }) {
  return (
    <>
      <path d="M-32 0 -35-11 -24-27 -12-41 10-44 27-32 34-17 31-4 22 0Z"
            fill={`url(#${gradient})`} stroke="#4e574b" strokeWidth="2" />
      <path d="M-35-11 -12-14 5-24 10-44 27-32 19-16 31-4 22 0H-32Z" fill="#525c52" opacity=".32" />
      <path d="M-24-27 -12-41 10-44 5-24 -12-14Z" fill="#d2cdad" opacity=".55" />
      <path d="m-14-10 8 2m18-22 8 6m-36-5 5-4m20 11 4 5" stroke="#575e53" strokeWidth="1.4" strokeLinecap="round" />
    </>
  );
}

export function LeverScene({ inputs, angle, copy, showTravel = false, showLegend = true, flight }: {
  inputs: LeverInputs;
  angle: number;
  copy: Copy;
  showTravel?: boolean;
  showLegend?: boolean;
  flight?: FlightView;
}) {
  const id = useId();
  const rockX = -inputs.loadArm * pixelsPerMetre;
  const pressX = inputs.effortArm * pixelsPerMetre;
  const radians = angle * Math.PI / 180;
  const pressPointX = pressX * Math.cos(radians) + 10 * Math.sin(radians);
  const pressPointY = pressX * Math.sin(radians) - 10 * Math.cos(radians);
  const travelY = pressX * Math.sin(radians);
  const markerX = pressX + 34;
  const arrowLength = showTravel ? inputs.appliedForce * 0.75 : 21 + Math.min(inputs.appliedForce / 4, 33);

  const minX = Math.min(0, pivotX + (flight?.extent.minX ?? 0) * pixelsPerMetre - 52);
  const maxX = Math.max(620, pivotX + (flight?.extent.maxX ?? 0) * pixelsPerMetre + 52);
  const minY = Math.min(0, pivotY - (flight?.extent.maxY ?? 0) * pixelsPerMetre - 40);
  const viewBox = showTravel ? '48 26 524 222' : `${minX} ${minY} ${maxX - minX} ${248 - minY}`;

  return (
    <figure className={flight ? 'lever-figure lever-flight-figure' : 'lever-figure'}>
      <svg viewBox={viewBox} role="img" aria-labelledby={id + '-title'}>
        <title id={id + '-title'}>{copy.diagram}</title>
        <defs>
          <linearGradient id={id + '-wood'} x2="0" y2="100%">
            <stop stopColor="#e9b579" />
            <stop offset="1" stopColor="#9b5b37" />
          </linearGradient>
          <linearGradient id={id + '-rock'} x2="85%" y2="90%">
            <stop stopColor="#aaa997" />
            <stop offset="1" stopColor="#686e65" />
          </linearGradient>
          <linearGradient id={id + '-stand'} x2="0" y2="100%">
            <stop stopColor="#687a70" />
            <stop offset="1" stopColor="#374b44" />
          </linearGradient>
        </defs>

        <path d={`M${minX + 66} 224H${maxX - 66}`} stroke="#cbc2aa" strokeWidth="2" />
        <path d="M80 224h460M138 232h57m230 0h57" stroke="#cbc2aa" strokeWidth="1" opacity=".55" />
        <path d="M79 143H541" stroke="#ac9f83" strokeDasharray="5 6" opacity=".55" />
        <g transform={`translate(${pivotX} ${pivotY})`}>
          <path d="M-50 80 -13 8 Q0-14 13 8L50 80Z" fill={`url(#${id}-stand)`} stroke="#324940" strokeWidth="2" />
          <path d="M-30 69 0 13 30 69Z" fill="none" stroke="#c4ccae" strokeWidth="2" opacity=".48" />
          <rect x="-58" y="75" width="116" height="9" rx="3" fill="#394940" />
          <g transform={`rotate(${angle})`} data-lever-angle={angle.toFixed(3)}>
            <rect x="-231" y="-10" width="462" height="21" rx="3" fill={`url(#${id}-wood)`} stroke="#70482d" strokeWidth="2" />
            {flight && Array.from({ length: Math.round(1.5 / handStep) }, (_, index) => {
              const x = (index + 1) * handStep * pixelsPerMetre;
              return <line key={index} x1={x} x2={x} y1="-10" y2={(index + 1) % 5 ? -4 : 2}
                           stroke="#654423" strokeWidth="1.5" />;
            })}
            <path d="M-218-4q46 7 100 0t104 1 116 0 114 0M-216 6q62-6 125 0t126 0 109-1 75 0"
                  fill="none" stroke="#70482d" strokeWidth="1.2" opacity=".55" />
            <path d="M-190 1q8-5 16 0-8 5-16 0m345 1q10-5 19 0-9 4-19 0" fill="#935b39" opacity=".65" />
            {!flight?.stone && (
              <g transform={`translate(${rockX} -10)`}>
                <Rock gradient={id + '-rock'} />
              </g>
            )}
            <circle cx={pressX} cy="-9" r="5" fill="#fbf4df" stroke="#9e462b" strokeWidth="2" />
          </g>
          {showTravel && (
            <>
              <g stroke="#b25637" strokeWidth="3" strokeLinecap="round" fill="none">
                <path d={`M0 94H${pressX} M0 90v8 M${pressX} 90v8`} />
              </g>
              <g stroke="#137264" strokeWidth="3.5" strokeLinecap="round" fill="none">
                <path d={`M${pressX} 0H${markerX} M${pressX * Math.cos(radians)} ${travelY}H${markerX}`}
                      strokeDasharray="3 5" />
                <path d={`M${markerX} 0V${travelY} M${markerX - 6} 0h12 M${markerX - 6} ${travelY}h12`} />
              </g>
            </>
          )}
          {flight?.stone && (
            <>
              <polyline data-flight-trail
                        points={flight.trail.map(({ x, y }) => `${x * pixelsPerMetre},${-y * pixelsPerMetre}`).join(' ')}
                        fill="none" stroke="#277467" strokeWidth="3" strokeDasharray="4 6" />
              <g transform={stoneTransform(flight.stone)} data-detached-stone>
                <Rock gradient={id + '-rock'} />
              </g>
            </>
          )}
          <circle r="8" fill="#e0e0cb" stroke="#394a3e" strokeWidth="3" />
          <circle r="2" fill="#394a3e" />
          {inputs.appliedForce > 0 && (
            <g transform={`translate(${pressPointX} ${pressPointY - 5})`}>
              {showTravel ? (
                <path d={`M-5 ${-arrowLength}H5V-17H13L0-2-13-17H-5Z`} fill="#a94026" />
              ) : (
                <path d={`M0 ${-arrowLength}V-3M-7-11 0-3 7-11`} stroke="#9e462b" strokeWidth="4"
                      strokeLinecap="round" strokeLinejoin="round" fill="none" />
              )}
            </g>
          )}
        </g>
      </svg>
      {showLegend && <figcaption className="lever-legend">
        <span className="lever-key lever-key-load">{copy.load}</span>
        <span className="lever-key lever-key-pivot">{copy.pivot}</span>
        <span className="lever-key lever-key-effort">{copy.effort}</span>
      </figcaption>}
    </figure>
  );
}
