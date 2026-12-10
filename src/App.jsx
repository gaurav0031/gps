import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Boot from './components/Boot'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Metrics from './components/Metrics'
import Section from './components/Section'
import ArchMap from './components/ArchMap'
import CaseStudies from './components/CaseStudies'
import Pipeline from './components/Pipeline'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Palette from './components/Palette'
import SideProjects from './components/SideProjects'

export default function App() {
  const [ready, setReady] = useState(false)
  const [palette, setPalette] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div className="scanlines">
      <Boot onDone={() => setReady(true)} />
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-0.5 bg-ok origin-left z-[70]" />
      <Nav onPalette={() => setPalette(true)} />
      <Palette open={palette} setOpen={setPalette} />
      {ready && (
        <main>
          <Hero />
          <Metrics />
          <Section id="architecture" kicker="live infrastructure" title={<>I don't just write the app.<br /><span className="text-mute">I run the box it lives on.</span></>}>
            <p className="text-slate-400 max-w-2xl mb-8">This is the shape of the AWS setup I designed and run for AeroBay's LMS: multi-AZ, private subnets, stateless app servers, automated backups. Hover any node to see what it does, then hit the spike button to watch it scale out like it does on exam day.</p>
            <ArchMap />
          </Section>
          <Section id="cases" kicker="production case studies" title="Real users. Real money. Real pagers.">
            <CaseStudies />
          </Section>
          <Section id="projects" kicker="side projects" title="Built for fun. Still shipped.">
            <SideProjects />
          </Section>
          <Section id="pipeline" kicker="ci/cd" title="Ship me to your team.">
            <Pipeline />
          </Section>
          <Section id="experience" kicker="system log" title="Where I've been on call.">
            <Experience />
          </Section>
          <Section id="stack" kicker="service health" title="What I run in production.">
            <Stack />
          </Section>
          <Section id="contact" kicker="final approval" title={<>Let's build something<br /><span className="text-ok glow">that stays up.</span></>}>
            <Contact />
          </Section>
          <footer className="border-t border-line py-8 text-center font-mono text-xs text-mute">
            built with react, express and too much coffee · © {new Date().getFullYear()} Gaurav Pratap Singh · press <span className="text-ok">⌘K</span> anywhere
          </footer>
        </main>
      )}
    </div>
  )
}
