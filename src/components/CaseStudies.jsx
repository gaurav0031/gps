import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { caseStudies } from '../data'
import FlowSim from './FlowSim'

export default function CaseStudies() {
  const [id, setId] = useState(caseStudies[0].id)
  const c = caseStudies.find((x) => x.id === id)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] gap-5">
      <div className="flex lg:flex-col gap-2 overflow-x-auto min-w-0">
        {caseStudies.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)}
            className={`text-left min-w-[220px] p-4 rounded-xl border transition ${id === x.id ? 'border-ok/60 bg-ok/5' : 'border-line hover:border-ok/30'}`}>
            <div className="font-mono text-[11px] text-mute">{x.code} · <span className="text-warn">{x.severity}</span></div>
            <div className="font-semibold mt-1">{x.title}</div>
            <div className="font-mono text-xs text-ok mt-1">{x.impact[0]}</div>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.article key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}
          className="panel p-6 md:p-8 min-w-0">
          <div className="font-mono text-xs text-mute mb-2">postmortem / {c.code.toLowerCase()}.md</div>
          <h3 className="text-2xl md:text-3xl font-bold">{c.title}</h3>
          {c.link && <a href={c.link} target="_blank" className="inline-block mt-2 font-mono text-xs text-info hover:underline">↗ {c.link.replace('https://', '').replace(/\/$/, '')} · live</a>}
          <div className="flex flex-wrap gap-2 mt-4">
            {c.stack.map((s) => <span key={s} className="font-mono text-[11px] px-2 py-1 rounded bg-line/60 text-slate-300">{s}</span>)}
          </div>
          <h4 className="font-mono text-xs text-ok mt-7 mb-2">## context</h4>
          <p className="text-slate-300">{c.context}</p>
          {c.flow && <FlowSim />}
          {c.media && (
            <figure className="mt-6 rounded-xl overflow-hidden border border-line bg-ink">
              <video src={c.media.src} poster={c.media.poster} autoPlay muted loop playsInline preload="metadata" className="w-full block aspect-[960/514] object-cover" />
              <figcaption className="px-4 py-2 font-mono text-[11px] text-mute border-t border-line">{c.media.caption}</figcaption>
            </figure>
          )}
          <h4 className="font-mono text-xs text-ok mt-6 mb-2">## what I did</h4>
          <ul className="space-y-2">
            {c.actions.map((a) => <li key={a} className="flex gap-3 text-slate-300"><span className="text-ok font-mono">›</span>{a}</li>)}
          </ul>
          {c.timeline && (
            <>
              <h4 className="font-mono text-xs text-ok mt-6 mb-3">## release history</h4>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {c.timeline.map(([d, t]) => (
                  <li key={d} className="rounded-lg border border-line px-3 py-2">
                    <div className="font-mono text-[11px] text-info">{d}</div>
                    <div className="text-sm text-slate-300">{t}</div>
                  </li>
                ))}
              </ol>
            </>
          )}
          <h4 className="font-mono text-xs text-ok mt-6 mb-3">## impact</h4>
          <div className="flex flex-wrap gap-2">
            {c.impact.map((m) => <span key={m} className="px-3 py-1.5 rounded-full border border-ok/40 text-ok text-sm">{m}</span>)}
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}
