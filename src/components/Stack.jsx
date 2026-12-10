import { skills, awards } from '../data'
import { Award } from 'lucide-react'

export default function Stack() {
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="panel p-5 hover:border-ok/40 transition group">
            <div className="flex items-center justify-between font-mono text-xs mb-3">
              <span className="text-slate-200">svc/{group.toLowerCase()}</span>
              <span className="text-ok flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-ok rounded-full" />healthy</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => <span key={s} className="text-sm px-2.5 py-1 rounded-md bg-line/50 text-slate-300 group-hover:text-slate-100 transition">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mt-10">
        {awards.map((a) => (
          <div key={a.title} className="flex gap-4 p-5 rounded-xl border border-line">
            <Award className="text-warn shrink-0" size={22} />
            <div><div className="font-semibold">{a.title}</div><div className="text-sm text-mute mt-1">{a.note}</div></div>
          </div>
        ))}
      </div>
    </>
  )
}
