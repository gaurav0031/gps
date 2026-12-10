import { motion } from 'framer-motion'
import { experience } from '../data'

export default function Experience() {
  return (
    <div className="relative border-l border-line ml-2 space-y-10">
      {experience.map((e, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="pl-8 relative">
          <span className={`absolute -left-[7px] top-2 w-3 h-3 rounded-full ${e.status === 'RUNNING' ? 'bg-ok animate-pulse shadow-[0_0_12px_#3dfc9b]' : 'bg-line'}`} />
          <div className="font-mono text-xs flex flex-wrap gap-3">
            <span className="text-mute">{e.period}</span>
            <span className={e.status === 'RUNNING' ? 'text-ok' : 'text-mute'}>[{e.status}]</span>
          </div>
          <h3 className="text-xl md:text-2xl font-semibold mt-1">{e.role} <span className="text-mute font-normal">@ {e.org}</span></h3>
          <ul className="mt-3 space-y-1.5 max-w-3xl">
            {e.points.map((p) => <li key={p} className="text-slate-400 flex gap-3"><span className="text-ok/70 font-mono">-</span>{p}</li>)}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}
