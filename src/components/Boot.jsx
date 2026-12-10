import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINES = [
  '[ ok ] mounting /dev/gaurav ...',
  '[ ok ] loading modules: react node express aws',
  '[ ok ] vpc up · alb healthy · ec2 2/2 in service',
  '[ ok ] redis connected · mysql connected',
  '[ ok ] 50,000 students served. 0 pages missed.',
  '> starting control room',
]

export default function Boot({ onDone }) {
  const [n, setN] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem('booted') } catch { /* storage blocked */ }
    if (seen) { setShow(false); onDone(); return }
    const t = setInterval(() => setN((x) => x + 1), 230)
    const skip = () => finish()
    const finish = () => { clearInterval(t); try { sessionStorage.setItem('booted', '1') } catch { /* ignore */ }; setShow(false); onDone() }
    const end = setTimeout(finish, LINES.length * 230 + 500)
    window.addEventListener('keydown', skip); window.addEventListener('click', skip)
    return () => { clearInterval(t); clearTimeout(end); window.removeEventListener('keydown', skip); window.removeEventListener('click', skip) }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] bg-ink grid place-items-center font-mono text-sm">
          <div className="w-[min(560px,90vw)]">
            {LINES.slice(0, n).map((l, i) => (
              <div key={i} className={l.startsWith('>') ? 'text-ok glow mt-2' : 'text-mute'}>
                {l.replace('[ ok ]', '')}{l.startsWith('[ ok ]') && <span className="text-ok"> [ ok ]</span>}
              </div>
            ))}
            <span className="text-ok blink">█</span>
            <div className="text-mute/60 text-xs mt-6">press any key to skip</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
