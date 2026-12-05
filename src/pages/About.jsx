import { AiTag } from '../components/ui.jsx'
const S = [
  ['The problem', 'Finding blood in an emergency often means phone calls, social media posts and guesswork. Families lose time they do not have, and willing donors rarely hear about nearby needs.'],
  ['The proposed solution', 'Bloodship is a concept platform that connects people who need blood with nearby potential donors, registered blood banks and hospitals, and shows the status of each request from start to finish.'],
  ['AI-assisted matching (demo simulation)', 'In this prototype, a simple scoring rule ranks fictional donors by blood group, distance, availability and time since last donation. No real AI model runs. A future version could learn from outcomes, always with medical professionals making the final call.'],
  ['Location-based search expansion', 'Requests start with a small radius. If too few potential donors respond, the radius grows in steps (2, 5, 10, 20 km), much like a ride-hailing app widening its search.'],
  ['SDG 3.8 alignment', 'Target 3.8 aims for universal access to quality essential health-care services. Faster, better coordinated access to safe blood supports that goal in Bangladesh.'],
  ['Long-term vision', 'Partnerships with licensed blood banks and hospitals, verified donor onboarding, privacy-first design, Bangla language support and demand forecasting to plan donation drives before shortages happen.'],
]
export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <AiTag>Concept prototype by Team Sanforce</AiTag>
      <h1 className="mt-4 text-3xl font-extrabold">About and how it works</h1>
      <div className="mt-8 space-y-4">{S.map(([t, d]) => <section key={t} className="card p-6"><h2 className="font-bold text-lg">{t}</h2><p className="mt-2 text-slate-600 leading-relaxed">{d}</p></section>)}</div>
    </div>
  )
}
