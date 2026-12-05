import { useState } from 'react'
import { GROUPS, COMPONENTS, URGENCY } from '../data.js'
import { Disclaimer } from '../components/ui.jsx'

export default function RequestBlood({ go, notify, addRequest, requests }) {
  const [f, setF] = useState({ patient: '', group: '', component: COMPONENTS[0], units: 1, hospital: '', location: '', urgency: URGENCY[0], notes: '' })
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    ;['patient', 'group', 'hospital', 'location'].forEach((k) => { if (!f[k].trim()) er[k] = 'Required' })
    if (!(Number(f.units) >= 1 && Number(f.units) <= 10)) er.units = 'Enter 1–10 units'
    setErr(er)
    if (Object.keys(er).length) return
    const id = 'BS-' + (1043 + requests.length - 3)
    addRequest({ id, patient: f.patient, group: f.group, units: Number(f.units), hospital: f.hospital, urgency: f.urgency, component: f.component, stage: 1 })
    notify(`Simulated request ${id} created. Searching for potential donors…`)
    go('find')
  }
  const Field = ({ k, label, children }) => (
    <label className="block"><span className="text-sm font-semibold">{label}</span><div className="mt-1.5">{children}</div>{err[k] && <p className="text-xs text-red-700 mt-1">{err[k]}: fill in {label.toLowerCase()}.</p>}</label>)
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold">Request blood</h1>
      <p className="mt-2 text-slate-600">Fill in the details below. Nothing you type is sent or saved anywhere.</p>
      <form onSubmit={submit} noValidate className="card p-6 mt-6 grid sm:grid-cols-2 gap-5">
        <Field k="patient" label="Patient or requester name"><input className="input" value={f.patient} onChange={set('patient')} placeholder="Use a demo name" /></Field>
        <Field k="group" label="Blood group"><select className="input" value={f.group} onChange={set('group')}><option value="">Select…</option>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></Field>
        <Field k="component" label="Blood component"><select className="input" value={f.component} onChange={set('component')}>{COMPONENTS.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field k="units" label="Units required"><input type="number" min="1" max="10" className="input" value={f.units} onChange={set('units')} /></Field>
        <Field k="hospital" label="Hospital name"><input className="input" value={f.hospital} onChange={set('hospital')} placeholder="e.g. Demo City Hospital" /></Field>
        <Field k="location" label="Location"><input className="input" value={f.location} onChange={set('location')} placeholder="Area or district" /></Field>
        <div className="sm:col-span-2">
          <span className="text-sm font-semibold">Urgency</span>
          <div className="mt-1.5 grid grid-cols-2 sm:grid-cols-4 gap-2" role="radiogroup">
            {URGENCY.map((u) => <button type="button" key={u} role="radio" aria-checked={f.urgency === u} onClick={() => setF({ ...f, urgency: u })} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold cursor-pointer ${f.urgency === u ? 'border-crimson bg-crimson-soft text-crimson' : 'border-slate-300 bg-white'}`}>{u}</button>)}
          </div>
        </div>
        <div className="sm:col-span-2"><Field k="notes" label="Additional notes"><textarea rows="3" className="input" value={f.notes} onChange={set('notes')} /></Field></div>
        <div className="sm:col-span-2"><Disclaimer>Demo only. Real requests must be confirmed by a hospital or licensed blood bank. Do not enter real personal or medical information.</Disclaimer></div>
        <div className="sm:col-span-2"><button className="btn-primary w-full sm:w-auto">Create simulated request</button></div>
      </form>
    </div>
  )
}
