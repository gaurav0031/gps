import { motion } from 'framer-motion'

export default function Section({ id, kicker, title, children, className = '' }) {
  return (
    <section id={id} className={`relative max-w-6xl mx-auto px-5 py-10 ${className}`}>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
        <div className="font-mono text-xs text-ok tracking-widest mb-3">// {kicker}</div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-10">{title}</h2>
        {children}
      </motion.div>
    </section>
  )
}
