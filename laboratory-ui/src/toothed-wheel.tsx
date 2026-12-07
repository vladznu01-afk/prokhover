export function ToothedWheel({ radius, teeth, fill, toothDepth = 3 }: { radius: number; teeth: number; fill: string; toothDepth?: number }) {
  // Tooth spacing and highlights stay consistent across mechanisms.
  const teethPath = Array.from({ length: teeth * 4 }, (_, index) => {
    const angle = 2 * Math.PI * index / (teeth * 4);
    const edge = index % 4 === 1 || index % 4 === 2 ? radius : radius - toothDepth;
    return `${edge * Math.cos(angle)},${edge * Math.sin(angle)}`;
  }).join(' ');

  return (
    <g>
      <polygon points={teethPath} fill={fill} stroke="#594d37" strokeWidth="1.25" />
      <circle r={radius * 0.68} fill="none" stroke="#fff7db" strokeOpacity=".53" strokeWidth="2" />
      <path d={`M${-radius * 0.55} 0H${radius * 0.55} M0 ${-radius * 0.55}V${radius * 0.55}`}
            stroke="#594d37" strokeOpacity=".7" strokeWidth="2" />
      <circle r={radius * 0.17} fill="#645844" />
      <circle cx={radius * 0.43} r={Math.max(1.8, radius * 0.085)} fill="#fff5ce" />
    </g>
  );
}
