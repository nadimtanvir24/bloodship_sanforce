import { Plus, Search, HeartHandshake, Activity } from 'lucide-react'
import { DONORS, DEMAND, STAGES } from '../data.js'
import { AiTag, BloodBadge, Pill, urgencyStyle } from '../components/ui.jsx'

export default function Dashboard({ go, requests, setActiveId }) {
  const open = requests.filter((r) => r.stage < 5).length
  const stats = [['Open requests', open], ['Fulfilled', requests.length - open], ['Potential donors nearby', DONORS.filter((d) => d.km <= 5).length]]
  const max = Math.max(...DEMAND.map((d) => d[1]))
  const view = (id, p) => { setActiveId(id); go(p) }
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">Welcome back, Demo User</h1>
      <p className="text-slate-600 mt-1">Demo dashboard with simulated data only.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn-primary" onClick={() => go('request')}><Plus size={16} />New request</button>
        <button className="btn-ghost" onClick={() => go('find')}><Search size={16} />Find donors</button>
        <button className="btn-ghost" onClick={() => go('donor')}><HeartHandshake size={16} />Donor view</button>
      </div>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">{stats.map(([l, v]) => <div key={l} className="card p-5"><p className="text-3xl font-extrabold text-crimson">{v}</p><p className="text-sm text-slate-600">{l}</p></div>)}</div>
      <div className="mt-6 grid lg:grid-cols-5 gap-6">
        <section className="card p-5 lg:col-span-3">
          <h2 className="font-bold text-lg">Recent requests</h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {requests.map((r) => (
              <li key={r.id} className="py-3 flex items-center gap-3">
                <BloodBadge g={r.group} />
                <div className="flex-1 min-w-0"><p className="font-semibold text-sm truncate">{r.id} · {r.hospital}</p><p className="text-xs text-slate-500">{r.units} unit(s) · {r.component}</p></div>
                <div className="hidden sm:block"><Pill cls={urgencyStyle(r.urgency)}>{r.urgency}</Pill></div>
                <div className="text-right"><p className="text-xs font-semibold">{STAGES[r.stage]}</p><button onClick={() => view(r.id, 'track')} className="text-xs text-crimson font-semibold cursor-pointer">Track</button></div>
              </li>))}
          </ul>
        </section>
        <section className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="font-bold text-lg">Demand insights</h2><Activity size={18} className="text-crimson" /></div>
          <div className="mt-2"><AiTag>Simulated forecast — demo</AiTag></div>
          <div className="mt-4 space-y-2">{DEMAND.map(([g, v]) => <div key={g} className="flex items-center gap-2 text-xs"><span className="w-8 font-bold">{g}</span><div className="flex-1 h-2.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-crimson" style={{ width: `${(v / max) * 100}%` }} /></div><span className="w-6 text-right text-slate-500">{v}</span></div>)}</div>
          <p className="text-[11px] text-slate-400 mt-3">Illustrative values, not real statistics.</p>
        </section>
      </div>
      <section className="card p-5 mt-6">
        <div className="flex items-center justify-between"><h2 className="font-bold text-lg">Nearby donors preview</h2><button onClick={() => go('find')} className="text-sm font-semibold text-crimson cursor-pointer">See all</button></div>
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{DONORS.slice(0, 4).map((d) => <div key={d.id} className="rounded-xl bg-mist p-3 flex items-center gap-3"><BloodBadge g={d.group} /><div><p className="text-sm font-semibold">{d.name}</p><p className="text-xs text-slate-500">~{d.km} km · {d.status}</p></div></div>)}</div>
      </section>
    </div>
  )
}
