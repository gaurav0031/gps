import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'

const BASE = {
  users: { x: 70, y: 220, label: 'Students', sub: '~50K users', info: 'Students and teachers from 200+ schools hitting the LMS.' },
  dns: { x: 200, y: 220, label: 'DNS + SSL', sub: 'TLS everywhere', info: 'Domains, DNS records and TLS certificates I configure and renew.' },
  alb: { x: 350, y: 220, label: 'ALB', sub: 'public · 2 AZs', info: 'Application Load Balancer in public subnets across two Availability Zones, with health checks.' },
  redis: { x: 790, y: 110, label: 'Redis', sub: 'session store', info: 'ElastiCache Redis holds sessions, so any app server can serve any user.' },
  efs: { x: 790, y: 220, label: 'EFS', sub: 'shared storage', info: 'Shared file system so every app server sees the same Moodle data.' },
  mysql: { x: 790, y: 330, label: 'MySQL', sub: 'private subnet', info: 'Database in an isolated private subnet. Only the app tier can reach it.' },
  backup: { x: 790, y: 445, label: 'AWS Backup', sub: 'automated', info: 'Automated, encrypted backups of the database and shared storage.' },
  bastion: { x: 350, y: 370, label: 'Bastion', sub: 'locked-down access', info: 'The only way in for admins. App servers are never exposed directly.' },
  ci: { x: 200, y: 90, label: 'GitHub Actions', sub: 'CI/CD', info: 'Automated UAT deploys with post-deploy checks before anything reaches production.' },
}

function Node({ n, active, onHover, color = '#3dfc9b' }) {
  return (
    <g onMouseEnter={onHover} onFocus={onHover} tabIndex={0} className="cursor-pointer outline-none">
      <rect x={n.x - 58} y={n.y - 26} width="116" height="52" rx="10" fill="#0b1016"
        stroke={active ? color : '#1f2b38'} strokeWidth={active ? 2 : 1} />
      <text x={n.x} y={n.y - 3} textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="Space Grotesk" fontWeight="600">{n.label}</text>
      <text x={n.x} y={n.y + 14} textAnchor="middle" fill="#6b7a8c" fontSize="10" fontFamily="JetBrains Mono">{n.sub}</text>
    </g>
  )
}

function Packet({ path, dur, delay, color }) {
  return (
    <circle r="3.5" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
      <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}

export default function ArchMap() {
  const [spike, setSpike] = useState(false)
  const [hover, setHover] = useState('alb')
  const [rps, setRps] = useState(120)
  const count = spike ? 4 : 2
  const ec2 = Array.from({ length: count }, (_, i) => ({ x: 570, y: 220 + (i - (count - 1) / 2) * (spike ? 72 : 100), label: `App server ${i + 1}`, sub: `AZ ${i % 2 ? 'b' : 'a'}${spike && i >= 2 ? ' · scaled out' : ''}`, info: 'Stateless Moodle app server in a private subnet. Reachable only from the load balancer. Session affinity with a shared Redis session store. Scales out by adding servers behind the ALB.' }))
  const nodes = { ...BASE, ...Object.fromEntries(ec2.map((e, i) => [`ec2-${i}`, e])) }

  useEffect(() => {
    const t = setInterval(() => setRps((r) => {
      const target = spike ? 900 : 120
      return Math.round(r + (target - r) * 0.25 + (Math.random() - 0.5) * (spike ? 60 : 16))
    }), 400)
    return () => clearInterval(t)
  }, [spike])

  const cpu = Math.min(95, Math.round((rps / count) / 6))
  const p = (a, b) => `M${a.x},${a.y} L${b.x},${b.y}`
  const edges = [
    [nodes.users, nodes.dns], [nodes.dns, nodes.alb],
    ...ec2.flatMap((e) => [[nodes.alb, e], [e, nodes.redis], [e, nodes.efs], [e, nodes.mysql]]),
  ]
  const info = nodes[hover] ?? nodes.alb

  return (
    <div className="panel p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-4 mb-4 font-mono text-xs">
        <span className="text-mute">zones <span className="text-slate-200">2 AZs</span></span>
        <span className="text-mute">req/s <span className="text-ok">{rps}</span></span>
        <span className="text-mute">cpu avg <span className={cpu > 70 ? 'text-warn' : 'text-ok'}>{cpu}%</span></span>
        <span className="text-mute">instances <span className="text-ok">{count}/{count} healthy</span></span>
        <button onClick={() => setSpike((s) => !s)}
          className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded border transition ${spike ? 'border-warn text-warn bg-warn/10' : 'border-ok/40 text-ok hover:bg-ok/10'}`}>
          <Zap size={13} /> {spike ? 'end exam-day spike' : 'simulate exam-day spike'}
        </button>
      </div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 880 480" className="min-w-[720px] w-full">
          <rect x="270" y="40" width="600" height="380" rx="14" fill="none" stroke="#1a2430" strokeDasharray="4 6" />
          <text x="285" y="62" fill="#6b7a8c" fontSize="10" fontFamily="JetBrains Mono">VPC · public / private app / private data subnets · NAT gateways</text>
          {edges.map(([a, b], i) => <path key={i} d={p(a, b)} stroke="#1f2b38" strokeWidth="1.5" className="dash" fill="none" />)}
          <path d={p(nodes.ci, nodes.alb)} stroke="#5cc8ff33" strokeWidth="1.5" className="dash" fill="none" />
          <path d={p(nodes.bastion, ec2[ec2.length - 1])} stroke="#ffb54733" strokeWidth="1.5" className="dash" fill="none" />
          <path d={p(nodes.mysql, nodes.backup)} stroke="#5cc8ff33" strokeWidth="1.5" className="dash" fill="none" />
          <path d={`M${nodes.efs.x + 58},${nodes.efs.y} C 875,${nodes.efs.y} 875,${nodes.backup.y} ${nodes.backup.x + 58},${nodes.backup.y}`} stroke="#5cc8ff33" strokeWidth="1.5" className="dash" fill="none" />
          <line x1={ec2[0].x} y1={ec2[0].y + 26} x2={ec2[1].x} y2={ec2[1].y - 26} stroke="#3dfc9b55" strokeDasharray="2 4" />
          {edges.map(([a, b], i) => (
            <Packet key={`${count}-${i}`} path={p(a, b)} dur={spike ? 0.8 : 1.8} delay={(i * 0.37) % 1.5} color={spike ? '#ffb547' : '#3dfc9b'} />
          ))}
          {spike && edges.slice(0, 2).map(([a, b], i) => <Packet key={`x${i}`} path={p(a, b)} dur={0.5} delay={0.25} color="#ffb547" />)}
          {Object.entries(nodes).map(([k, n]) => (
            <Node key={k} n={n} active={hover === k} onHover={() => setHover(k)}
              color={k === 'ci' || k === 'backup' ? '#5cc8ff' : k === 'bastion' ? '#ffb547' : '#3dfc9b'} />
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-3 font-mono text-[11px] text-mute">
        <span className="text-slate-300">security groups:</span>
        {['internet', 'ALB', 'app servers', 'MySQL · Redis · EFS'].map((t, i, a) => (
          <span key={t} className="flex items-center gap-2"><span className="px-2 py-0.5 rounded border border-line text-slate-300">{t}</span>{i < a.length - 1 && <span className="text-ok">→</span>}</span>
        ))}
        <span className="ml-1">each tier accepts traffic only from the one before it</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={hover} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="mt-3 font-mono text-sm text-slate-300 border-t border-line pt-3">
          <span className="text-ok">{info.label}</span> · {info.info}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
