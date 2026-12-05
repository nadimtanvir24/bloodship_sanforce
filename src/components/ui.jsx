import { Droplet, Menu, X, Info } from 'lucide-react'
import { useState } from 'react'

export function Logo({ size = 34, light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="11" fill={light ? '#fff' : '#9B1226'} />
        <path d="M20 7c5 6 9 10.5 9 15.5a9 9 0 0 1-18 0C11 17.500 15 13 20 7z" fill={light ? '#9B1226' : '#fff'} />
        <circle cx="20" cy="22.500" r="3.200" fill={light ? '#fff' : '#9B1226'} />
        <path d="M13 31.500l-3 3M27 31.500l3 3" stroke={light ? '#fff' : '#14213d'} strokeWidth="2" strokeLinecap="round" opacity=".0" />
      </svg>
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>Bloodship</span>
    </span>
  )
}

export function DemoBanner() {
  return (
    <div className="bg-navy text-white text-xs text-center py-2 px-4">
      Demo prototype by Team Sanforce. All donors, hospitals and statuses are fictional simulated data.
    </div>
  )
}

export function AiTag({ children = 'AI-assisted matching — Demo simulation' }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson-soft text-crimson text-xs font-semibold px-3 py-1"><Droplet size={12} />{children}</span>
}

export function Disclaimer({ children }) {
  return <div className="flex gap-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3.5"><Info size={18} className="shrink-0 mt-0.5" /><p>{children}</p></div>
}

export function Header({ page, go }) {
  const [open, setOpen] = useState(false)
  const links = [['home', 'Home'], ['about', 'How It Works'], ['find', 'Find Blood'], ['donor', 'Become a Donor'], ['about', 'About'], ['dashboard', 'Dashboard']]
  const nav = (p) => { setOpen(false); go(p) }
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
        <button onClick={() => nav('home')} aria-label="Bloodship home" className="cursor-pointer"><Logo /></button>
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {links.map(([p, label], i) => (
            <button key={i} onClick={() => nav(p)} className={`px-3 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-slate-100 ${page === p && label !== 'About' ? 'text-crimson' : 'text-slate-700'}`}>{label}</button>
          ))}
          <button onClick={() => nav('request')} className="btn-primary ml-2">Request blood</button>
        </nav>
        <button className="lg:hidden p-2 cursor-pointer" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 grid gap-1">
          {links.map(([p, label], i) => <button key={i} onClick={() => nav(p)} className="text-left px-3 py-2.5 rounded-lg font-semibold hover:bg-slate-100">{label}</button>)}
          <button onClick={() => nav('request')} className="btn-primary mt-2">Request blood</button>
        </div>
      )}
    </header>
  )
}

export function Footer({ go }) {
  return (
    <footer className="bg-navy text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3 text-sm">
        <div><Logo light /><p className="mt-3 text-slate-400">Connecting Blood. Connecting Lives.</p></div>
        <div className="grid gap-2 content-start">
          {[['request', 'Request blood'], ['find', 'Find donors'], ['donor', 'Donor dashboard'], ['track', 'Track a request']].map(([p, l]) => <button key={p} className="text-left hover:text-white cursor-pointer" onClick={() => go(p)}>{l}</button>)}
        </div>
        <p className="text-slate-400">Static demonstration prototype built by Team Sanforce for Aethermind Hackathon 2026. Not connected to real donors, hospitals, blood banks or medical databases. Not for emergency use. In an emergency, contact your local emergency services or hospital.</p>
      </div>
    </footer>
  )
}

export const urgencyStyle = (u) => u === 'Immediate' ? 'bg-red-100 text-red-800' : u === 'Within 1 hour' ? 'bg-orange-100 text-orange-800' : u === 'Within 24 hours' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
export const Pill = ({ cls, children }) => <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>{children}</span>
export const BloodBadge = ({ g }) => <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-crimson-soft text-crimson font-extrabold text-sm">{g}</span>
