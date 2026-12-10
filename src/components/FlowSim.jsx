import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play } from 'lucide-react'

const ACTORS = ['Student', 'Website', 'Database', 'Razorpay', 'Zoho']
const BASE = [
  [0, 1, 'sign in, pick a category'],
  [1, 2, 'already registered this season?'],
  [0, 1, 'submit team form'],
  [1, 1, 're-validate: dates, rules, duplicates, rate limit'],
  [1, 2, 'save registration · initiated'],
  [1, 3, 'create payment link'],
  [0, 3, 'pay'],
  [3, 1, 'signed webhook'],
  [1, 1, 'verify signature + amount'],
]
const OUTCOMES = {
  success: { label: 'payment succeeds', color: 'text-ok', steps: [[1, 2, 'mark success · confirm coupon'], [1, 4, 'sync to ops sheet'], [1, 0, 'status poll → Registered ✓']] },
  mismatch: { label: 'amount mismatch', color: 'text-warn', steps: [[1, 2, 'amount mismatch · held, not confirmed'], [1, 0, 'status poll → under review']] },
  failed: { label: 'payment fails', color: 'text-hot', steps: [[1, 2, 'mark failed'], [1, 0, 'status poll → failed · retry allowed']] },
}

const BG = { 'text-ok': 'bg-ok', 'text-warn': 'bg-warn', 'text-hot': 'bg-hot' }

function Arrow({ from, to, text, color }) {
  const n = ACTORS.length
  if (from === to) {
    return (
      <div className="relative h-9">
        <div className="absolute top-1/2 -translate-y-1/2 font-mono text-[11px] px-2 py-0.5 rounded border border-line bg-ink text-slate-300 whitespace-nowrap"
          style={{ left: `${((from + 0.5) / n) * 100}%`, transform: 'translate(-50%,-50%)' }}>⟳ {text}</div>
      </div>
    )
  }
  const l = Math.min(from, to), r = Math.max(from, to)
  const left = ((l + 0.5) / n) * 100, width = ((r - l) / n) * 100
  return (
    <div className="relative h-9">
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.35 }}
        style={{ left: `${left}%`, width: `${width}%`, originX: from < to ? 0 : 1 }}
        className={`absolute top-[60%] h-px ${BG[color]}`}>
        <span className={`absolute -top-[5px] text-[10px] ${color} ${from < to ? '-right-1' : '-left-1'}`}>{from < to ? '▶' : '◀'}</span>
      </motion.div>
      <div className="absolute top-0 font-mono text-[11px] text-slate-300 whitespace-nowrap -translate-x-1/2" style={{ left: `${left + width / 2}%` }}>{text}</div>
    </div>
  )
}

export default function FlowSim() {
  const [outcome, setOutcome] = useState('success')
  const [shown, setShown] = useState(0)
  const timer = useRef(null)
  const steps = [...BASE, ...OUTCOMES[outcome].steps]

  const run = (o = outcome) => {
    clearInterval(timer.current); setOutcome(o); setShown(0)
    const total = BASE.length + OUTCOMES[o].steps.length
    timer.current = setInterval(() => setShown((s) => { if (s + 1 >= total) clearInterval(timer.current); return s + 1 }), 420)
  }
  const box = useRef(null)
  const inView = useInView(box, { once: true, margin: '-120px' })
  useEffect(() => { if (inView) run('success') }, [inView])
  useEffect(() => () => clearInterval(timer.current), [])

  const done = shown >= steps.length
  return (
    <div ref={box} className="mt-6 rounded-xl border border-line bg-ink/60 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-mono text-xs text-ok mr-2">## live registration flow</span>
        {Object.entries(OUTCOMES).map(([k, v]) => (
          <button key={k} onClick={() => run(k)}
            className={`font-mono text-[11px] px-2.5 py-1.5 rounded border transition ${outcome === k && shown ? `border-current ${v.color}` : 'border-line text-mute hover:text-slate-200'}`}>
            <Play size={10} className="inline mr-1 -mt-0.5" />{v.label}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[640px] relative">
          <div className="grid grid-cols-5 mb-2">
            {ACTORS.map((a) => <div key={a} className="text-center"><span className="inline-block font-mono text-[11px] px-2 py-1 rounded bg-line/60 text-slate-200">{a}</span></div>)}
          </div>
          <div className="absolute inset-x-0 top-8 bottom-0 grid grid-cols-5 pointer-events-none">
            {ACTORS.map((a) => <div key={a} className="mx-auto w-px bg-line/70" />)}
          </div>
          <div className="relative min-h-[120px]">
            {steps.slice(0, shown).map(([f, t, txt], i) => (
              <Arrow key={`${outcome}-${i}`} from={f} to={t} text={txt} color={i >= BASE.length ? OUTCOMES[outcome].color : 'text-ok'} />
            ))}
            {!shown && <div className="text-center font-mono text-xs text-mute pt-10">pick an outcome to replay a real registration</div>}
          </div>
        </div>
      </div>
      {done && <div className={`mt-3 font-mono text-xs ${OUTCOMES[outcome].color}`}>● {{ success: 'confirmed by the webhook, never by the browser.', mismatch: 'nothing is confirmed until the money matches.', failed: 'no seat is taken, and the student can retry right away.' }[outcome]}</div>}
    </div>
  )
}
