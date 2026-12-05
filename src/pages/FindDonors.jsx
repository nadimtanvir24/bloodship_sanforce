import { useState, useMemo } from 'react'
import { MapPin, Clock, Radar } from 'lucide-react'
import { DONORS, GROUPS, compat } from '../data.js'
import SimMap from '../components/Map.jsx'
import { AiTag, Disclaimer, BloodBadge, Pill, urgencyStyle } from '../components/ui.jsx'

const RADII = [2, 5, 10, 20]
export default function FindDonors({ active, notify, go }) {
  const [radius, setRadius] = useState(5)
  const [group, setGroup] = useState(active?.group || 'O-')
  const [avail, setAvail] = useState('all')
  const [interest, setInterest] = useState({})

  const ranked = useMemo(() => {
    const urgent = active?.urgency === 'Immediate' ? 1.15 : 1
    return DONORS.filter((d) => d.km <= radius && compat(group, d.group) !== 'none' && (avail === 'all' || d.status === 'Available'))
      .map((d) => {
        const score = Math.round(Math.min(99, (compat(group, d.group) === 'exact' ? 50 : 36) + (1 - d.km / 20) * 30 + (d.status === 'Available' ? 14 : 3) + (d.days > 90 ? 5 : 0)) * 1)
        return { ...d, score, compatKind: compat(group, d.group), urgent }
      }).sort((a, b) => b.score - a.score)
  }, [radius, group, avail, active])

  const sparse = ranked.length < 3 && radius < 20
  const next = RADII.find((r) => r > radius)
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-3xl font-extrabold">Find donors</h1>
          {active && <p className="text-slate-600 mt-1">Request {active.id} · {active.group} · {active.units} unit(s) · {active.hospital} <Pill cls={urgencyStyle(active.urgency)}>{active.urgency}</Pill></p>}</div>
        <AiTag />
      </div>
      <div className="card p-4 mt-6 grid sm:grid-cols-3 gap-4">
        <div><p className="text-sm font-semibold">Search radius</p><div className="mt-1.5 flex gap-1.5">{RADII.map((r) => <button key={r} aria-pressed={radius === r} onClick={() => setRadius(r)} className={`flex-1 rounded-lg border py-2 text-sm font-semibold cursor-pointer ${radius === r ? 'bg-crimson text-white border-crimson' : 'bg-white border-slate-300'}`}>{r} km</button>)}</div></div>
        <label><span className="text-sm font-semibold">Patient blood group</span><select className="input mt-1.5" value={group} onChange={(e) => setGroup(e.target.value)}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></label>
        <label><span className="text-sm font-semibold">Availability</span><select className="input mt-1.5" value={avail} onChange={(e) => setAvail(e.target.value)}><option value="all">All</option><option value="Available">Available only</option></select></label>
      </div>
      {sparse && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-crimson-soft text-crimson px-4 py-3 text-sm font-semibold">
          <Radar size={18} /> Only {ranked.length} potential match{ranked.length === 1 ? '' : 'es'} within {radius} km. The system would expand the search.
          <button className="btn-primary !py-1.5 ml-auto" onClick={() => { setRadius(next); notify(`Search expanded to ${next} km (simulated)`) }}>Expand to {next} km</button>
        </div>)}
      {active?.urgency === 'Immediate' && <p className="mt-3 text-sm text-slate-600"><b>Urgency priority:</b> this request is marked Immediate, so in the demo these donors would be notified first.</p>}
      <div className="mt-6 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3"><SimMap donors={ranked} radius={radius} group={group} /></div>
        <div className="lg:col-span-2 space-y-3 max-h-[560px] overflow-auto pr-1">
          <p className="text-sm font-semibold text-slate-600">{ranked.length} potential donor(s) within {radius} km</p>
          {ranked.length === 0 && <div className="card p-5 text-sm text-slate-600">No donors match these filters. Try a wider radius.</div>}
          {ranked.map((d) => (
            <div key={d.id} className="card p-4">
              <div className="flex items-center gap-3"><BloodBadge g={d.group} />
                <div className="flex-1"><p className="font-bold">{d.name} <span className="text-xs font-normal text-slate-400">(fictional)</span></p>
                  <p className="text-xs text-slate-500 flex items-center gap-3"><span className="flex items-center gap-1"><MapPin size={12} />~{d.km} km</span><span className="flex items-center gap-1"><Clock size={12} />{d.status}</span></p></div>
                <div className="text-right"><p className="text-lg font-extrabold text-crimson">{d.score}</p><p className="text-[10px] text-slate-500">prelim. score</p></div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <Pill cls={d.compatKind === 'exact' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}>{d.compatKind === 'exact' ? 'Same group' : 'Possibly compatible'}</Pill>
                <button disabled={interest[d.id]} onClick={() => { setInterest({ ...interest, [d.id]: 1 }); notify(`Interest sent to ${d.name} (simulated)`) }} className="btn-ghost !py-1.5 disabled:opacity-60">{interest[d.id] ? 'Interest sent' : 'Express interest'}</button>
              </div>
            </div>))}
        </div>
      </div>
      <div className="mt-6"><Disclaimer>Matching is preliminary and simulated. It is not a medical confirmation of compatibility. Authorised medical professionals must screen donors and test blood before any donation or transfusion.</Disclaimer></div>
      <button className="btn-ghost mt-4" onClick={() => go('track')}>Track this request</button>
    </div>
  )
}
