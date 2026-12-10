import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data'

const items = [
  ['Go to infrastructure', () => go('architecture')], ['Go to case studies', () => go('cases')],
  ['Go to side projects', () => go('projects')], ['Run the deploy pipeline', () => go('pipeline')], ['Go to experience', () => go('experience')],
  ['Go to stack', () => go('stack')], ['Contact Gaurav', () => go('contact')],
  ['Download resume', () => window.open(profile.resume, '_blank')],
  ['Open GitHub', () => window.open(profile.github, '_blank')], ['Copy email', () => navigator.clipboard?.writeText(profile.email)],
]
function go(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

export default function Palette({ open, setOpen }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  useEffect(() => {
    const k = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) } if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  useEffect(() => { setQ(''); setI(0) }, [open])
  const list = items.filter(([l]) => l.toLowerCase().includes(q.toLowerCase()))
  const pick = (f) => { setOpen(false); setTimeout(f, 50) }
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm grid place-items-start pt-[18vh] px-4">
          <motion.div initial={{ scale: 0.96, y: -10 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}
            className="panel w-full max-w-lg mx-auto overflow-hidden">
            <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0) }} placeholder="Type a command…"
              onKeyDown={(e) => { if (e.key === 'ArrowDown') setI((x) => Math.min(x + 1, list.length - 1)); if (e.key === 'ArrowUp') setI((x) => Math.max(x - 1, 0)); if (e.key === 'Enter' && list[i]) pick(list[i][1]) }}
              className="w-full bg-transparent px-5 py-4 border-b border-line outline-none font-mono text-sm" />
            <div className="max-h-80 overflow-y-auto p-2">
              {list.map(([l, f], j) => (
                <button key={l} onMouseEnter={() => setI(j)} onClick={() => pick(f)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-sm ${j === i ? 'bg-ok/10 text-ok' : 'text-slate-300'}`}>{l}</button>
              ))}
              {!list.length && <div className="px-3 py-4 text-mute text-sm font-mono">no match</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
