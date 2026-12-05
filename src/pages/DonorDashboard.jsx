import { useState } from 'react'
import { MapPin, Droplet } from 'lucide-react'
import { INCOMING, HISTORY } from '../data.js'
import { Disclaimer, Pill, urgencyStyle } from '../components/ui.jsx'

export default function DonorDashboard({ notify }) {
  const [on, setOn] = useState(true)
  const [reqs, setReqs] = useState(INCOMING)
  const respond = (id, status) => { setReqs(reqs.map((r) => r.id === id ? { ...r, status } : r)); notify(status === 'accepted' ? 'Accepted. The hospital team would now confirm your eligibility (simulated).' : 'Request declined (simulated).') }
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">Donor dashboard</h1>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <section className="card p-5 md:col-span-1 h-fit">
          <div className="flex items-center gap-3"><span className="w-14 h-14 rounded-2xl bg-crimson text-white grid place-items-center text-lg font-extrabold">O+</span><div><p className="font-bold">Demo Donor</p><p className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={12} />Dhaka (sample)</p></div></div>
          <div className="mt-5 flex items-center justify-between rounded-xl bg-mist p-3">
            <div><p className="text-sm font-semibold">Available to donate</p><p className="text-xs text-slate-500">{on ? 'You may receive requests' : 'Requests paused'}</p></div>
            <button role="switch" aria-checked={on} aria-label="Availability" onClick={() => { setOn(!on); notify(on ? 'Availability off (simulated)' : 'Availability on (simulated)') }} className={`w-12 h-7 rounded-full p-1 transition cursor-pointer ${on ? 'bg-crimson' : 'bg-slate-300'}`}><span className={`block w-5 h-5 rounded-full bg-white transition ${on ? 'translate-x-5' : ''}`} /></button>
          </div>
          <p className="mt-4 text-sm text-slate-600"><b>{HISTORY.length}</b> past donations (simulated)</p>
        </section>
        <div className="md:col-span-2 space-y-6">
          <section className="card p-5">
            <h2 className="font-bold text-lg">Incoming requests</h2>
            {!on && <p className="mt-3 text-sm text-slate-600">You are unavailable. Turn availability on to receive requests.</p>}
            {on && <div className="mt-3 space-y-3">{reqs.map((r) => (
              <div key={r.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center gap-2"><Pill cls="bg-crimson-soft text-crimson">{r.group} needed</Pill><Pill cls={urgencyStyle(r.urgency)}>{r.urgency}</Pill></div>
                <p className="mt-2 text-sm font-semibold">{r.hospital}</p><p className="text-xs text-slate-500">~{r.km} km from you</p>
                {r.status === 'pending' ? <div className="mt-3 flex gap-2"><button className="btn-primary !py-2" onClick={() => respond(r.id, 'accepted')}>Accept</button><button className="btn-ghost !py-2" onClick={() => respond(r.id, 'declined')}>Decline</button></div>
                  : <p className={`mt-3 text-sm font-semibold ${r.status === 'accepted' ? 'text-emerald-700' : 'text-slate-500'}`}>{r.status === 'accepted' ? 'Accepted — awaiting medical screening' : 'Declined'}</p>}
              </div>))}</div>}
          </section>
          <section className="card p-5">
            <h2 className="font-bold text-lg">Donation history <span className="text-xs font-normal text-slate-400">(simulated)</span></h2>
            <ul className="mt-3 divide-y divide-slate-100">{HISTORY.map((h) => <li key={h.date} className="py-2.5 flex items-center gap-3 text-sm"><Droplet size={16} className="text-crimson" /><span className="font-semibold">{h.date}</span><span className="text-slate-500 flex-1">{h.place}</span><span className="text-slate-500">{h.type}</span></li>)}</ul>
          </section>
          <Disclaimer>Donation eligibility must be assessed by authorised medical professionals. Bloodship never decides whether you can donate.</Disclaimer>
        </div>
      </div>
    </div>
  )
}
