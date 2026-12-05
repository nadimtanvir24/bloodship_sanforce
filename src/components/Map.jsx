import { Droplet } from 'lucide-react'
// Simulated map: SVG streets + donor markers. No tiles, no API key.
export default function SimMap({ donors, radius, group }) {
  const C = 250
  const pos = (d) => { const r = (d.km / radius) * 190; const a = (d.angle * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)] }
  return (
    <div className="card overflow-hidden relative">
      <svg viewBox="0 0 500 500" className="w-full h-auto bg-slate-100" role="img" aria-label="Simulated map of nearby donors">
        <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
          <path d="M0 120 L500 170" /><path d="M0 330 L500 290" /><path d="M110 0 L150 500" /><path d="M370 0 L330 500" /><path d="M0 460 L500 40" strokeWidth="6" />
        </g>
        <path d="M0 400 C120 360 200 450 320 420 S470 380 500 410 L500 500 L0 500Z" fill="#dbe7f3" />
        {[0.33, 0.66, 1].map((f) => <circle key={f} cx={C} cy={C} r={190 * f} fill={f === 1 ? 'rgba(155,18,38,.05)' : 'none'} stroke="#9b1226" strokeOpacity=".35" strokeDasharray="5 6" />)}
        <circle cx={C} cy={C} r="12" fill="#9b1226" className="ring" style={{ transformOrigin: `${C}px ${C}px` }} />
        <circle cx={C} cy={C} r="9" fill="#14213d" stroke="#fff" strokeWidth="3" />
        {donors.map((d) => { const [x, y] = pos(d); const ok = d.status === 'Available'
          return <g key={d.id}><circle cx={x} cy={y} r="14" fill={ok ? '#9b1226' : '#94a3b8'} stroke="#fff" strokeWidth="3" /><text x={x} y={y + 3.500} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">{d.group}</text></g> })}
        <text x="14" y="26" fontSize="12" fontWeight="700" fill="#475569">{radius} km radius</text>
      </svg>
      <div className="absolute bottom-3 left-3 flex gap-3 bg-white/95 rounded-lg px-3 py-1.5 text-xs font-semibold shadow">
        <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-full bg-navy" />Requester</span>
        <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-full bg-crimson" />Available</span>
        <span className="flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-full bg-slate-400" />Busy</span>
      </div>
      <span className="absolute top-3 right-3 bg-white/95 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 shadow">Simulated map</span>
    </div>
  )
}
