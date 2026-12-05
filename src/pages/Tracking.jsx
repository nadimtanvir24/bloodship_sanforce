import { Check } from 'lucide-react'
import { STAGES } from '../data.js'
import { Pill, urgencyStyle } from '../components/ui.jsx'

const NOTES = ['Your request was recorded.', 'Looking for potential donors within the starting radius.', 'Nearby potential donors received a notification.', 'At least one donor has responded.', 'The hospital team is arranging screening and donation.', 'The request is marked fulfilled.']
export default function Tracking({ active, requests, setActiveId, advance, go }) {
  const s = active.stage
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">Request tracking</h1>
      <label className="block mt-4"><span className="text-sm font-semibold">Request</span>
        <select className="input mt-1.5" value={active.id} onChange={(e) => setActiveId(e.target.value)}>{requests.map((r) => <option key={r.id} value={r.id}>{r.id} · {r.group} · {r.hospital}</option>)}</select></label>
      <div className="card p-6 mt-5">
        <div className="flex flex-wrap items-center gap-2"><p className="font-bold">{active.id}</p><Pill cls="bg-crimson-soft text-crimson">{active.group}</Pill><Pill cls={urgencyStyle(active.urgency)}>{active.urgency}</Pill></div>
        <p className="text-sm text-slate-500 mt-1">{active.units} unit(s) of {active.component.toLowerCase()} · {active.hospital}</p>
        <ol className="mt-6">
          {STAGES.map((t, i) => { const done = i < s, cur = i === s
            return <li key={t} className="flex gap-4">
              <div className="flex flex-col items-center"><span className={`w-8 h-8 rounded-full grid place-items-center text-sm font-bold ${done ? 'bg-emerald-600 text-white' : cur ? 'bg-crimson text-white ring-4 ring-crimson-soft' : 'bg-slate-200 text-slate-500'}`}>{done || (cur && i === 5) ? <Check size={16} /> : i + 1}</span>{i < 5 && <span className={`w-0.5 flex-1 min-h-8 ${done ? 'bg-emerald-600' : 'bg-slate-200'}`} />}</div>
              <div className="pb-6"><p className={`font-semibold ${i > s ? 'text-slate-400' : ''}`}>{t}</p>{i <= s && <p className="text-sm text-slate-500">{NOTES[i]}</p>}</div>
            </li> })}
        </ol>
        <div className="flex flex-wrap gap-3"><button className="btn-primary" disabled={s >= 5} onClick={() => advance(active.id)}>Simulate next stage</button><button className="btn-ghost" onClick={() => go('find')}>View donors</button></div>
        <p className="text-xs text-slate-400 mt-4">All statuses are simulated for demonstration.</p>
      </div>
    </div>
  )
}
