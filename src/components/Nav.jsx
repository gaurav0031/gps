import { useEffect, useState } from 'react'
import { Command } from 'lucide-react'

const links = [['#architecture', 'infra'], ['#cases', 'cases'], ['#projects', 'projects'], ['#experience', 'log'], ['#stack', 'stack'], ['#contact', 'contact']]

export default function Nav({ onPalette }) {
  const [up, setUp] = useState('00:00:00')
  useEffect(() => {
    const start = Date.now()
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - start) / 1000)
      setUp([s / 3600, (s / 60) % 60, s % 60].map((v) => String(Math.floor(v)).padStart(2, '0')).join(':'))
    }, 1000)
    return () => clearInterval(t)
  }, [])
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-ink/70 backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center gap-4 font-mono text-xs">
        <a href="#top" className="text-ok font-bold">gaurav@prod:~$</a>
        <span className="hidden sm:flex items-center gap-2 text-mute">
          <span className="w-2 h-2 rounded-full bg-ok animate-pulse" /> all systems operational · uptime {up}
        </span>
        <nav className="ml-auto hidden md:flex gap-5">
          {links.map(([h, l]) => <a key={h} href={h} className="text-mute hover:text-ok transition">{l}</a>)}
        </nav>
        <button onClick={onPalette} className="flex items-center gap-1 border border-line rounded px-2 py-1 text-mute hover:text-ok hover:border-ok/50">
          <Command size={12} />K
        </button>
      </div>
    </header>
  )
}
