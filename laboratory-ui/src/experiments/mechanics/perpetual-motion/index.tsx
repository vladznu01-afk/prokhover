import type { LabProps } from '../../../challenge';
import { MechanicsLab } from '../../../mechanics-lab';
import { capacity, defaults, simulateWater, waterLevels, waterCycle } from './model';

function Tank({ x, y, amount, label }: { x: number; y: number; amount: number; label: string }) {
  const height = amount / capacity * 65;
  return <g transform={`translate(${x} ${y})`}>
    <text x="78" y="-10" textAnchor="middle" fontWeight="600">{label}</text>
    <rect width="156" height="70" fill="white" />
    <rect y={70 - height} width="156" height={height} fill="#82d5eb" />
    <path d="M0 0V70H156V0" fill="none" stroke="#285361" strokeWidth="3" />
    <path d="M0 5H156" stroke="#507582" strokeWidth="1.5" strokeDasharray="4 4" />
    {[1, 2, 3, 4].map(tick => <path key={tick} d={`M0 ${70 - tick * 13}h10`} stroke="#285361" strokeWidth="2" />)}
    <text x="78" y="46" textAnchor="middle" fontSize="23" fontWeight="650">{amount.toFixed(1)} L</text>
  </g>;
}

function Wheel({ angle }: { angle: number }) {
  return <g transform={`translate(113 174) rotate(${angle})`} stroke="#70482b">
    <circle r="35" fill="#fcf1d8" strokeWidth="5" />
    {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`rotate(${i * 36})`}>
      <path d="M0 0V-35" strokeWidth="4" />
      <rect x="-5" y="-47" width="10" height="15" rx="2" fill="#ce8544" strokeWidth="2" />
    </g>)}
    <circle r="13" fill="#22464a" strokeWidth="2" />
    <circle r="5" fill="#edb846" stroke="none" />
  </g>;
}

export function Lab({ copy, challenges, demo }: LabProps) {
  const light = [copy.off, copy.dim, copy.bright];
  return <MechanicsLab demo={demo} challenges={challenges} copy={copy} defaults={defaults}
    controls={[
      { key: 'lamp', min: 0, max: 2, step: 1, choices: ['off', 'dim', 'bright'] },
      { key: 'battery', min: 0, max: 2, step: 1, choices: ['disconnected', 'weak', 'strong'] },
    ]}
    simulate={demo ? waterCycle : simulateWater}
    scene={(inputs, frame) => {
      const { upper, lower } = frame ?? waterLevels(inputs);
      const supply = frame && 'supply' in frame ? Number(frame.supply) : 0;
      // Round the two destinations first so the three displayed readings always add to 5 L.
      const displaySupply = capacity - Number(upper.toFixed(1)) - Number(lower.toFixed(1));
      const progress = 1 - supply / capacity;
      const flowing = demo && supply > 0;
      const lit = inputs.lamp > 0 && (!demo || flowing);
      const description = [copy.supply, displaySupply.toFixed(1), copy.litre, copy.upper, upper.toFixed(1),
        copy.litre, copy.lower, lower.toFixed(1), copy.litre].join(' ');
      return <svg viewBox="0 0 440 326" width="100%" role="img" aria-label={description}
          style={{display:'block', maxWidth:650, margin:'auto'}} fontFamily="system-ui, sans-serif" fontSize="18" fill="#173744">
        <rect width="440" height="326" rx="18" fill="#f1f7f5"/>
        <Tank x={14} y={38} label={copy.supply} amount={displaySupply}/>
        <Tank x={270} y={38} label={copy.upper} amount={upper}/>
        <path d="M43 248H397V306H43Z" fill="white"/>
        <rect x="43" y={306-lower*11} width="354" height={lower*11} fill="#82d5eb"/>
        <path d="M43 248V306H397V248" fill="none" stroke="#285361" strokeWidth="3"/>
        <text x="220" y="289" textAnchor="middle" fontWeight="600">{copy.lower} · {lower.toFixed(1)} L</text>
        <path d="M73 109V126M350 303V108" stroke="#275666" strokeWidth="16"/>
        <path d="M73 109V126M350 303V108" stroke="#acdfe8" strokeWidth="10"/>
        {flowing && <g stroke="#1688b5" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 12">
          <path d="M73 121V303" strokeDashoffset={-progress*420}/>
          <path d="M350 303V108" strokeDashoffset={-progress*360}/>
        </g>}
        <Wheel angle={-progress*720}/>
        <path d="M126 174H221V207H350M221 174V154" fill="none" stroke="#b37c1c" strokeWidth="4"/>
        <circle cx="221" cy="174" r="5" fill="#96691c"/>
        <g transform="translate(221 127)" stroke="#745120" strokeWidth="3">
          {lit && <circle r={inputs.lamp === 2 ? 40 : 30} stroke="none" fill="#ffe291" opacity=".65"/>}
          <path d="M-9 19C-9 11-20 11-20-4A20 20 0 1 1 20-4C20 11 9 11 9 19Z"
                fill={lit ? inputs.lamp === 2 ? '#ffae21' : '#ffda65' : '#fff'}/>
          <path d="M-9 24H9M-6 29H6M-4 19L-7-3L0 3L7-3L4 19" fill="none"/>
        </g>
        <text x="221" y="79" textAnchor="middle">{light[inputs.lamp]}</text>
        <circle cx="350" cy="207" r="22" fill="#12604f"/>
        <path d="M350 220V195M340 205L350 195L360 205" stroke="white" strokeWidth="4" fill="none"/>
        <text x="311" y="190" textAnchor="end">{copy.pump}</text>
        {inputs.battery > 0 && <g transform="translate(264 226)">
          <path d="M20 0V-19" stroke="#b37c1c" strokeWidth="4"/>
          <rect width="40" height="20" rx="3" fill="white" stroke="#285361" strokeWidth="2"/>
          <path d="M41 6V14" stroke="#285361" strokeWidth="5"/>
          <rect x="4" y="4" width={inputs.battery * 16} height="12" fill="#168465"/>
        </g>}
      </svg>;
    }}
    metrics={settings => {
      const { upper, lower } = waterLevels(settings);
      return [{ key: 'upper', value: upper, unit: 'litre' }, { key: 'lower', value: lower, unit: 'litre' }];
    }} />;
}
