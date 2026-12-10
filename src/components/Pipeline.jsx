import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Loader2, Rocket } from 'lucide-react'
import { profile } from '../data'

const STAGES = [
  { name: 'checkout', logs: ['cloning gaurav0031/career @ main', 'HEAD: 1.5+ years of production commits'] },
  { name: 'build', logs: ['compiling react, next.js, node, express', 'bundling php + moodle plugins', 'build ok in 1.5 yrs'] },
  { name: 'test', logs: ['✓ ships features end to end', '✓ debugs JWT/CORS at 2 AM without panic', '✓ owns AWS infra, not just the code', '3 passed, 0 failed'] },
  { name: 'security', logs: ['scanning... found & fixed a production auth flaw', 'ran security reviews on custom endpoints', 'no critical issues'] },
  { name: 'deploy:uat', logs: ['deploying → your-team (uat)', 'post-deploy validation passed'] },
  { name: 'deploy:prod', logs: ['awaiting approval from: you', `→ ${profile.email}`] },
]

export default function Pipeline() {
  const [stage, setStage] = useState(-1)
  const [logs, setLogs] = useState([])
  const running = useRef(false)
  const box = useRef(null)
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }) }, [logs, stage])

  const start = async () => {
    if (running.current) return
    running.current = true; setLogs([]); setStage(0)
    for (let i = 0; i < STAGES.length; i++) {
      setStage(i)
      for (const l of STAGES[i].logs) {
        await new Promise((r) => setTimeout(r, 380))
        setLogs((x) => [...x, { s: STAGES[i].name, l }])
      }
    }
    setStage(STAGES.length); running.current = false
  }

  const done = stage >= STAGES.length
  return (
    <div className="panel p-5 md:p-7">
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div>
          <div className="font-mono text-xs text-mute">workflow</div>
          <div className="font-mono text-lg">deploy-gaurav.yml</div>
        </div>
        <button onClick={start} disabled={stage >= 0 && !done}
          className="ml-auto inline-flex items-center gap-2 bg-ok text-ink font-semibold px-5 py-2.5 rounded-lg disabled:opacity-60 hover:shadow-[0_0_30px_rgba(61,252,155,.5)] transition">
          <Rocket size={16} /> {done ? 'Run again' : stage >= 0 ? 'Running…' : 'Run pipeline'}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {STAGES.map((s, i) => {
          const st = i < stage ? 'ok' : i === stage ? 'run' : 'idle'
          return (
            <div key={s.name} className="flex items-center gap-2">
              <motion.div layout className={`flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-md border ${st === 'ok' ? 'border-ok/50 text-ok bg-ok/5' : st === 'run' ? 'border-warn/60 text-warn bg-warn/5' : 'border-line text-mute'}`}>
                {st === 'ok' ? <Check size={13} /> : st === 'run' ? <Loader2 size={13} className="animate-spin" /> : <span className="w-[13px] h-[13px] rounded-full border border-line" />}
                {s.name}
              </motion.div>
              {i < STAGES.length - 1 && <span className={`w-5 h-px ${i < stage ? 'bg-ok' : 'bg-line'}`} />}
            </div>
          )
        })}
      </div>
      <div ref={box} className="bg-ink rounded-lg border border-line p-4 h-56 overflow-y-auto font-mono text-[13px]">
        {logs.length === 0 && <div className="text-mute">$ waiting for trigger… hit “Run pipeline” to ship Gaurav to your team.</div>}
        {logs.map((x, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
            <span className="text-mute">[{x.s}]</span> <span className={x.l.startsWith('✓') ? 'text-ok' : 'text-slate-300'}>{x.l}</span>
          </motion.div>
        ))}
        {done && (
          <div className="mt-3 text-ok glow">
            ● Pipeline green. Final step needs a human. <a className="underline" href="#contact">Approve deploy →</a>
          </div>
        )}
      </div>
    </div>
  )
}
