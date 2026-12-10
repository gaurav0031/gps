import { motion } from 'framer-motion'
import { ArrowDownRight, Download } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data'
import Terminal from './Terminal'

const words = ['ships.', 'scales.', 'stays up.']

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/3 w-[600px] h-[600px] bg-ok/10 blur-[140px] rounded-full" />
      <div className="relative max-w-6xl mx-auto px-5 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center w-full">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 font-mono text-xs border border-ok/30 text-ok rounded-full px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-ok animate-pulse" /> open to SDE / full stack / cloud roles
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95]">
            Gaurav Pratap Singh<br />
            <span className="text-mute text-3xl md:text-5xl font-medium">writes code that </span>
            <span className="relative inline-block text-3xl md:text-5xl text-ok glow">
              {words.map((w, i) => (
                <motion.span key={w} className="absolute left-0 whitespace-nowrap"
                  initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 3, times: [0, 0.1, 0.85, 1], repeat: Infinity, repeatDelay: 6, delay: i * 3 }}>{w}</motion.span>
              ))}
              <span className="invisible">stays up.</span>
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 text-lg text-slate-400 max-w-xl">
            {profile.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#cases" className="group inline-flex items-center gap-2 bg-ok text-ink font-semibold px-5 py-3 rounded-lg hover:shadow-[0_0_30px_rgba(61,252,155,.5)] transition">
              See production work <ArrowDownRight size={18} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition" />
            </a>
            <a href={profile.resume} target="_blank" className="inline-flex items-center gap-2 border border-line px-5 py-3 rounded-lg hover:border-ok/50 hover:text-ok transition"><Download size={18} /> Resume</a>
            <a href={profile.github} target="_blank" aria-label="GitHub" className="grid place-items-center w-12 border border-line rounded-lg hover:text-ok hover:border-ok/50"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className="grid place-items-center w-12 border border-line rounded-lg hover:text-ok hover:border-ok/50"><Linkedin size={18} /></a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          <Terminal />
        </motion.div>
      </div>
    </section>
  )
}
