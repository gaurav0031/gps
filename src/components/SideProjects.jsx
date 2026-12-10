import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Github } from './BrandIcons'
import { sideProjects } from '../data'

export default function SideProjects() {
  return (
    <div className="grid gap-5">
      {sideProjects.map((p, i) => (
        <motion.article key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          className={`panel p-6 md:p-7 grid gap-6 ${p.image ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]' : ''}`}>
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-warn">{p.kind}</div>
            <h3 className="text-2xl font-bold mt-1">{p.name}</h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-4 font-mono text-[11px]">
              {p.pipeline.map((s, j) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span className="px-2 py-1 rounded border border-ok/30 text-ok bg-ok/5">{s}</span>
                  {j < p.pipeline.length - 1 && <span className="text-mute">→</span>}
                </span>
              ))}
            </div>
            <ul className="mt-5 space-y-2">
              {p.points.map((t) => <li key={t} className="flex gap-3 text-slate-300"><span className="text-ok font-mono">›</span>{t}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2 mt-5">
              {p.stack.map((s) => <span key={s} className="font-mono text-[11px] px-2 py-1 rounded bg-line/60 text-slate-300">{s}</span>)}
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a href={p.github} target="_blank" className="inline-flex items-center gap-2 border border-line px-4 py-2 rounded-lg text-sm hover:border-ok/50 hover:text-ok"><Github size={16} /> Code</a>
              {p.live && <a href={p.live} target="_blank" className="inline-flex items-center gap-2 bg-ok text-ink font-semibold px-4 py-2 rounded-lg text-sm">Live demo <ArrowUpRight size={16} /></a>}
              {p.note && <span className="font-mono text-xs text-mute">{p.note}</span>}
            </div>
          </div>
          {p.image && (
            <figure className="min-w-0 self-center rounded-xl overflow-hidden border border-line">
              <img src={p.image.src} alt={p.image.alt} loading="lazy" className="w-full block" />
              <figcaption className="px-3 py-2 font-mono text-[11px] text-mute border-t border-line bg-ink">running on a Raspberry Pi · plates blurred</figcaption>
            </figure>
          )}
        </motion.article>
      ))}
    </div>
  )
}
