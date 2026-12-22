import type { Copy } from '../../../format';
import { available, nextGap, returnHeight, shares, spin } from './model';

const style = { display: 'block', maxWidth: 620, margin: 'auto' };

export function Rotors({ frame, copy }: { frame: ReturnType<typeof spin>['frames'][number]; copy: Copy }) {
  return <svg viewBox="0 0 440 300" width="100%" role="img" aria-label={copy.animation}
      style={style} fontFamily="system-ui,sans-serif" fontSize="19" textAnchor="middle" fill="#163a3c">
    <rect width="440" height="300" rx="18" fill="#eff6f4"/>
    {(['free', 'loaded'] as const).map((key, index) => {
      const energy = index ? frame.stored : 100;
      return <g key={key} transform={`translate(${110 + index * 220} 130)`}>
        <text y="-93" fontWeight="600">{copy[key]}</text>
        <g transform={`rotate(${frame[key]})`}>
          <circle r="69" fill="white" stroke="#226b63" strokeWidth="13"/>
          <path d="M0-68V68M-68 0H68M-48-48L48 48M48-48L-48 48" stroke="#226b63" strokeWidth="9"/>
          <circle r="16"/><circle r="6" fill="white"/>
          <circle cy="-69" r="10" fill="#ffb63c" stroke="#6b4114" strokeWidth="3"/>
        </g>
        <rect x="-80" y="95" width="160" height="12" rx="5" fill="#d2e3e1"/>
        <rect x="-80" y="95" width={1.6 * energy} height="12" rx="5" fill="#14735e"/>
        <text y="141">{Math.round(energy)} {copy.joule}</text>
      </g>;
    })}
  </svg>;
}

function Bulb({ lit }: { lit: boolean }) {
  return <g stroke="#895411" strokeWidth="4">
    {lit && <g stroke="#e5981b">
      <circle r="49" fill="#ffefae" stroke="none"/>
      {[-120,-60,0,60,120].map(angle =>
        <path key={angle} d="M0-40V-55" transform={`rotate(${angle})`} />)}
    </g>}
    <path d="M-12 29C-12 17-28 15-28-4a28 28 0 1 1 56 0C28 15 12 17 12 29Z"
      fill={lit ? '#ffce4d' : '#fff'}/>
    <path d="M-12 37H12M-8 45H8M0 26L-8-4L0 2L8-4L0 26" fill="none"/>
  </g>;
}

export function EnergyPath({ id, copy, revealed }: { id: string; copy: Copy; revealed: boolean }) {
  return <svg viewBox="0 0 420 252" width="100%" role="img" aria-label={copy[id + (revealed ? "After" : "Before")]} style={style}
    fontFamily="system-ui,sans-serif" fontSize="21" fontWeight="550" textAnchor="middle" fill="#163a3c">
    <rect width="420" height="252" rx="18" fill="#eff6f4"/>
    {id === 'lamp' && <>
      <path d="M100 110H310V150" fill="none" stroke="#487679" strokeWidth="7"/>
      <g transform="translate(95 110)">
        <g className={revealed ? 'energy-wheel slowing' : 'energy-wheel'}>
          <g className={revealed ? "coast" : undefined}>
          <circle r="61" fill="white" stroke="#226b63" strokeWidth="12"/>
          <path d="M0-60V60M-60 0H60M-42-42L42 42M42-42L-42 42" stroke="#226b63" strokeWidth="9"/>
          <circle r="14"/><circle cy="-61" r="10" fill="#ffb63c" stroke="#6b4114" strokeWidth="3"/>
          </g>
        </g>
      </g>
      <path d="M179 110H232" stroke="#eff6f4" strokeWidth="10"/>
      <path d={revealed ? 'M179 110H232' : 'M179 110L227 80'} stroke="#163a3c" strokeWidth="6"/>
      <circle cx="179" cy="110" r="6"/><circle cx="232" cy="110" r="6"/>
      <g transform="translate(310 107)"><Bulb lit={revealed}/></g>
      <text x="95" y="218">{copy.wheel}</text>
      <text x="310" y="218">{revealed ? copy.light : copy.lamp}</text>
    </>}
    {id === 'lift' && <>
      <path d="M34 70H193M34 195H193" stroke="#567676" strokeWidth="3" strokeDasharray="6 6"/>
      <text x="113" y="43">{copy.start}</text>
      <path d="M113 56V195" stroke="#819995" strokeWidth="3" className="energy-cord"
        strokeDasharray="139" strokeDashoffset={revealed ? returnHeight(125) : 0}/>
      <g className="energy-weight" style={{transform: `translateY(${revealed ? -returnHeight(125) : 0}px)`}}>
        <rect x="69" y="177" width="88" height="36" rx="6" fill="#166552"/>
        <path d="M84 195H142" stroke="white" strokeWidth="3"/>
      </g>
      <text x="299" y="43">{revealed ? copy.spent : copy.battery}</text>
      <rect x="207" y="62" width="184" height="58" rx="7" stroke="#163a3c" strokeWidth="4" fill="white"/>
      <path d="M396 78V104" stroke="#163a3c" strokeWidth="8"/>
      {Array.from({ length: shares }, (_, i) =>
        <rect key={i} x={215 + i * 34} y="70" width="30" height="42" rx="3"
          fill={i < available ? '#16866c' : '#e1e9e7'}/>)}
      <g transform="translate(260 180) scale(.7)"><Bulb lit/></g>
      <text x="339" y="189">{copy.lamp}</text>
    </>}
    {id === 'engine' && <>
      <rect x="25" y="99" width="95" height="87" rx="16" stroke="#93522a" fill="#ffca90" strokeWidth="4"/>
      <path d="M40 166q-10-12 0-23t0-22M70 166q-10-12 0-23t0-22M100 166q-10-12 0-23t0-22"
        fill="none" stroke="#ab5222" strokeWidth="5"/>
      <rect x="249" y="89" width="145" height="99" rx="9" fill={revealed ? '#fbd198' : '#9dd9ee'}/>
      <path d="M72 99V66H131V124H147M222 124H235V65H275V113H365V138H275V163H365V45H392"
        fill="none" stroke="#376067" strokeWidth="10" strokeLinejoin="round"/>
      <rect x="147" y="62" width="75" height="80" fill="white" stroke="#34575c" strokeWidth="4"/>
      <path d="M184 30V93M153 93H216" stroke="#14735e" strokeWidth="12"/>
      <path d="M184 181V152M172 165L184 152L196 165" fill="none" stroke="#14735e" strokeWidth="5"/>
      <text x="72" y="222">{copy.boiler}</text><text x="184" y="222">{copy.piston}</text>
      <text x="321" y="222">{revealed ? copy.warmer : copy.water}</text>
    </>}
    {id === 'cooler' && <>
      <path d="M32 193H388M32 73H388" stroke="#739590" strokeDasharray="7 6" strokeWidth="2"/>
      <text x="210" y="229">{copy.zero}</text>
      {[copy.before, copy.after].map((name, i) => <g key={name} transform={`translate(${112 + i*196} 0)`}>
        <text y="41">{name}</text>
        <rect x="-29" y="61" width="58" height="132" rx="6" fill="#d2e5e9"/>
        {i && !revealed ? <text y="146" fontSize="45">?</text> :
          <g transform={`translate(0 ${193 - (i ? nextGap(120) : 120)})`}>
            <rect x="-23" width="46" height={i ? nextGap(120) : 120} fill="#60bce0"/>
            <path d="M-31 0H31" stroke="#145886" strokeWidth="7"/>
          </g>}
      </g>)}
    </>}
  </svg>;
}
