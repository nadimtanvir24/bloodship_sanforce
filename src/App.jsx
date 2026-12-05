import { useState, useCallback } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { Header, Footer, DemoBanner } from './components/ui.jsx'
import Landing from './pages/Landing.jsx'
import Dashboard from './pages/Dashboard.jsx'
import RequestBlood from './pages/RequestBlood.jsx'
import FindDonors from './pages/FindDonors.jsx'
import DonorDashboard from './pages/DonorDashboard.jsx'
import Tracking from './pages/Tracking.jsx'
import About from './pages/About.jsx'
import { SEED_REQUESTS } from './data.js'

export default function App() {
  const [page, setPage] = useState('home')
  const [requests, setRequests] = useState(SEED_REQUESTS)
  const [activeId, setActiveId] = useState(SEED_REQUESTS[0].id)
  const [toast, setToast] = useState(null)

  const go = useCallback((p) => { setPage(p); window.scrollTo({ top: 0 }) }, [])
  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 3500) }, [])
  const active = requests.find((r) => r.id === activeId) || requests[0]
  const addRequest = (r) => { setRequests((rs) => [r, ...rs]); setActiveId(r.id) }
  const advance = (id) => setRequests((rs) => rs.map((r) => r.id === id && r.stage < 5 ? { ...r, stage: r.stage + 1 } : r))
  const props = { go, notify, requests, active, setActiveId, addRequest, advance }

  const pages = { home: Landing, dashboard: Dashboard, request: RequestBlood, find: FindDonors, donor: DonorDashboard, track: Tracking, about: About }
  const Page = pages[page] || Landing

  return (
    <div className="min-h-screen flex flex-col">
      <DemoBanner />
      <Header page={page} go={go} />
      <main className="flex-1"><Page {...props} /></main>
      <Footer go={go} />
      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-navy text-white rounded-xl px-4 py-3 shadow-xl text-sm max-w-[90vw]">
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />{toast}
          <button onClick={() => setToast(null)} aria-label="Dismiss" className="ml-2 cursor-pointer"><X size={14} /></button>
        </div>
      )}
    </div>
  )
}
