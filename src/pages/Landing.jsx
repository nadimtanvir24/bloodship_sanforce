import { HeartPulse, Users, Building2, MapPinned, Radar, Gauge, BarChart3, ShieldCheck, Search, BellRing, HandHeart, ArrowRight } from 'lucide-react'
import { AiTag } from '../components/ui.jsx'

export default function Landing({ go }) {
  const steps = [[Search, 'Request', 'Share blood group, units, hospital and urgency.'], [Radar, 'Match', 'Nearby potential donors are ranked and the search widens if needed.'], [BellRing, 'Notify', 'Urgent requests are prioritised for notification.'], [HandHeart, 'Coordinate', 'Donors respond and the hospital team confirms eligibility.']]
  return (
    <div>
      <section className="bg-gradient-to-b from-crimson-soft to-mist">
        <div className="max-w-6xl mx-auto px-4 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <AiTag />
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight">When every second matters, every connection counts.</h1>
            <p className="mt-5 text-lg text-slate-600 max-w-lg">Find potential blood donors, connect with nearby blood banks, and coordinate emergency blood requests — all in one place.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => go('request')}>Request blood</button>
              <button className="btn-ghost" onClick={() => go('donor')}>Become a donor</button>
            </div>
            <p className="mt-4 text-xs text-slate-500">Prototype for Aethermind Hackathon 2026 · Team Sanforce · Bangladesh</p>
          </div>
          <div className="card p-5 shadow-xl rotate-1 max-w-md w-full justify-self-center">
            <div className="flex items-center justify-between"><p className="font-bold">Request BS-1042</p><span className="text-xs font-semibold bg-red-100 text-red-800 rounded-full px-2.5 py-0.5">Immediate</span></div>
            <p className="text-sm text-slate-500 mt-1">O− · 2 units · Demo City Hospital</p>
            <div className="mt-4 space-y-2.5">
              {[['Rafiq A.', 'O+', '1.2 km', 94], ['Sadia R.', 'O−', '3.1 km', 88], ['Habib U.', 'O−', '14.1 km', 61]].map(([n, g, d, s]) => (
                <div key={n} className="flex items-center gap-3 rounded-xl bg-mist p-3">
                  <span className="w-10 h-10 rounded-lg bg-crimson text-white grid place-items-center text-sm font-extrabold">{g}</span>
                  <div className="flex-1"><p className="text-sm font-semibold">{n}</p><p className="text-xs text-slate-500">{d} away</p></div>
                  <div className="text-right"><p className="text-sm font-bold text-crimson">{s}</p><p className="text-[10px] text-slate-500">match score</p></div>
                </div>))}
            </div>
            <p className="text-[11px] text-slate-400 mt-3">Fictional donors. Preliminary match, subject to professional screening.</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold">How Bloodship works</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(([I, t, d], i) => <div key={t} className="card p-5"><span className="w-10 h-10 rounded-xl bg-crimson-soft text-crimson grid place-items-center"><I size={20} /></span><h3 className="mt-4 font-bold">{i + 1}. {t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div>)}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Built for three groups</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[[HeartPulse, 'Blood seekers', 'Families and patients who need blood quickly and want to see progress.', 'Request blood', 'request'], [Users, 'Donors', 'Volunteers who choose when they are available and respond to nearby requests.', 'Donor dashboard', 'donor'], [Building2, 'Institutions', 'Hospitals and blood banks that coordinate requests and confirm eligibility.', 'View dashboard', 'dashboard']].map(([I, t, d, b, p]) => (
            <div key={t} className="card p-6 flex flex-col"><I className="text-crimson" size={28} /><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-slate-600 flex-1">{d}</p><button onClick={() => go(p)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson cursor-pointer">{b} <ArrowRight size={15} /></button></div>))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-6">
        <div className="card p-7">
          <AiTag>Planned AI features — demo simulation</AiTag>
          <h2 className="mt-4 text-2xl font-extrabold">Matching that widens as needed</h2>
          <ul className="mt-5 space-y-4 text-sm">
            {[[Gauge, 'Smart donor ranking', 'Blood group, distance, availability and last-donation timing combine into a preliminary score.'], [Radar, 'Dynamic search expansion', 'Too few matches nearby? The radius grows step by step, like a ride-hailing app.'], [BellRing, 'Urgency prioritisation', 'Immediate requests are notified first.'], [BarChart3, 'Demand insights', 'Simulated demand by blood group helps plan donor drives.']].map(([I, t, d]) => <li key={t} className="flex gap-3"><I className="text-crimson shrink-0" size={20} /><span><b>{t}.</b> <span className="text-slate-600">{d}</span></span></li>)}
          </ul>
          <button className="btn-primary mt-6" onClick={() => go('find')}>Try the matching demo</button>
        </div>
        <div className="card p-7 bg-navy text-white border-0">
          <ShieldCheck size={30} className="text-red-300" />
          <h2 className="mt-4 text-2xl font-extrabold">Aligned with SDG 3.8</h2>
          <p className="mt-3 text-slate-300 text-sm leading-relaxed">SDG target 3.8 calls for access to quality essential health-care services for everyone. Timely access to safe blood is part of that. Bloodship explores how coordination technology could shorten the time between a request and a safe donation in Bangladesh.</p>
          <p className="mt-4 text-xs text-slate-400">Bloodship is a concept. It does not replace blood banks, hospital screening or medical judgement.</p>
          <button className="btn-ghost mt-6" onClick={() => go('about')}>Read the full story</button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4">
        <div className="card p-8 text-center"><MapPinned className="mx-auto text-crimson" size={30} /><h2 className="mt-3 text-2xl font-extrabold">Ready to see it in action?</h2><div className="mt-5 flex flex-wrap justify-center gap-3"><button className="btn-primary" onClick={() => go('request')}>Request blood</button><button className="btn-ghost" onClick={() => go('dashboard')}>Open demo dashboard</button></div></div>
      </section>
    </div>
  )
}
