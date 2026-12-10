import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { metrics } from '../data'

function Count({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf; const t0 = performance.now()
    const tick = (t) => { const p = Math.min((t - t0) / 1400, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{prefix}{v.toLocaleString('en-IN')}{suffix}</span>
}

export default function Metrics() {
  return (
    <div className="max-w-6xl mx-auto px-5 -mt-10 relative z-10">
      <div className="grid grid-cols-2 md:grid-cols-4 border border-line rounded-xl overflow-hidden bg-panel/60 backdrop-blur">
        {metrics.map((m, i) => (
          <div key={i} className="p-6 border-line [&:not(:last-child)]:border-r even:border-r-0 md:even:border-r">
            <div className="font-mono text-3xl md:text-4xl font-bold text-ok glow"><Count to={m.value} prefix={m.prefix} suffix={m.suffix} /></div>
            <div className="mt-2 text-sm text-mute">{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
