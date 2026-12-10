import { useEffect, useRef, useState } from 'react'
import { profile, caseStudies, skills, experience, sideProjects } from '../data'

const HELP = [
  'available commands:',
  '  whoami        who is this guy',
  '  projects      production work, not todo apps',
  '  stack         what I run in prod',
  '  experience    where I have been on call',
  '  resume        download the resume',
  '  contact       ways to reach me',
  '  deploy        ship me to your team',
  '  clear         wipe the screen',
]

function run(cmd) {
  const c = cmd.trim().toLowerCase()
  switch (c) {
    case '': return []
    case 'help': case 'ls': return HELP
    case 'whoami': return [profile.name, profile.role, profile.tagline]
    case 'projects': return caseStudies.map((p) => `${p.code}  ${p.title}  [${p.impact[0]}]`).concat(sideProjects.map((p) => `SIDE      ${p.name}`), '→ scroll to #cases and #projects for details')
    case 'stack': return Object.entries(skills).map(([k, v]) => `${k.padEnd(13)} ${v.join(', ')}`)
    case 'experience': return experience.map((e) => `${e.period.padEnd(22)} ${e.role} @ ${e.org}`)
    case 'contact': return [`email     ${profile.email}`, `github    ${profile.github}`, `linkedin  ${profile.linkedin}`]
    case 'resume': window.open(profile.resume, '_blank'); return ['opening resume.pdf ...']
    case 'deploy': document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' }); return ['routing you to the pipeline ...']
    case 'sudo hire gaurav': case 'sudo hire-gaurav': return ['[sudo] permission granted. sending offer letter to', `  ${profile.email}`, 'excellent decision.']
    case 'rm -rf /': return ['nice try. I take backups.']
    case 'exit': return ['there is no exit. only production.']
    default: return [`command not found: ${c}. try "help"`]
  }
}

export default function Terminal() {
  const [hist, setHist] = useState([{ cmd: 'whoami', out: run('whoami') }])
  const [val, setVal] = useState('')
  const [past, setPast] = useState([])
  const [pi, setPi] = useState(-1)
  const box = useRef(null)
  const input = useRef(null)

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }) }, [hist])

  const submit = (e) => {
    e.preventDefault()
    if (val.trim().toLowerCase() === 'clear') { setHist([]); setVal(''); return }
    setHist((h) => [...h, { cmd: val, out: run(val) }])
    setPast((p) => [val, ...p]); setPi(-1); setVal('')
  }
  const key = (e) => {
    if (e.key === 'ArrowUp' && past.length) { const i = Math.min(pi + 1, past.length - 1); setPi(i); setVal(past[i]); e.preventDefault() }
    if (e.key === 'ArrowDown') { const i = pi - 1; setPi(i); setVal(i < 0 ? '' : past[i]); e.preventDefault() }
  }

  return (
    <div className="panel overflow-hidden shadow-[0_0_60px_-20px_rgba(61,252,155,.35)]" onClick={() => input.current?.focus()}>
      <div className="flex items-center gap-2 px-4 h-9 border-b border-line">
        <span className="w-3 h-3 rounded-full bg-hot/80" /><span className="w-3 h-3 rounded-full bg-warn/80" /><span className="w-3 h-3 rounded-full bg-ok/80" />
        <span className="ml-3 font-mono text-xs text-mute">ssh gaurav@prod · type "help"</span>
      </div>
      <div ref={box} className="h-72 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed">
        {hist.map((h, i) => (
          <div key={i} className="mb-2">
            <div><span className="text-ok">➜</span> <span className="text-info">~</span> {h.cmd}</div>
            {h.out.map((l, j) => <div key={j} className="text-slate-400 whitespace-pre-wrap">{l}</div>)}
          </div>
        ))}
        <form onSubmit={submit} className="flex gap-2">
          <span className="text-ok">➜</span><span className="text-info">~</span>
          <input ref={input} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={key}
            aria-label="terminal input" autoComplete="off" spellCheck="false"
            className="flex-1 bg-transparent outline-none text-slate-100 caret-ok" />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-3">
        {['projects', 'stack', 'deploy', 'sudo hire gaurav'].map((c) => (
          <button key={c} onClick={(e) => { e.stopPropagation(); setHist((h) => [...h, { cmd: c, out: run(c) }]) }}
            className="font-mono text-[11px] px-2 py-1 rounded border border-line text-mute hover:text-ok hover:border-ok/50">{c}</button>
        ))}
      </div>
    </div>
  )
}
