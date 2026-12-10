import { useState } from 'react'
import { Send, Mail } from 'lucide-react'
import { Github, Linkedin } from './BrandIcons'
import { profile } from '../data'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [state, setState] = useState('idle')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setState('sending')
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!r.ok) throw new Error()
      setState('sent'); setForm({ name: '', email: '', company: '', message: '' })
    } catch { setState('error') }
  }

  const input = 'w-full bg-ink border border-line rounded-lg px-4 py-3 outline-none focus:border-ok/60 transition placeholder:text-mute/60'
  return (
    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10">
      <div>
        <p className="text-lg text-slate-400">The pipeline is green and waiting on one approval. If you are hiring for full stack, backend or cloud work, I would love to talk.</p>
        <div className="mt-8 space-y-3">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-ok"><Mail size={18} /> {profile.email}</a>
          <a href={profile.github} target="_blank" className="flex items-center gap-3 hover:text-ok"><Github size={18} /> github.com/gaurav0031</a>
          <a href={profile.linkedin} target="_blank" className="flex items-center gap-3 hover:text-ok"><Linkedin size={18} /> LinkedIn</a>
        </div>
      </div>
      <form onSubmit={submit} className="panel p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input required placeholder="Your name" value={form.name} onChange={set('name')} className={input} />
          <input required type="email" placeholder="Work email" value={form.email} onChange={set('email')} className={input} />
        </div>
        <input placeholder="Company / role (optional)" value={form.company} onChange={set('company')} className={input} />
        <textarea required rows={5} placeholder="What are you building?" value={form.message} onChange={set('message')} className={input} />
        <button disabled={state === 'sending'} className="w-full inline-flex justify-center items-center gap-2 bg-ok text-ink font-semibold py-3 rounded-lg hover:shadow-[0_0_30px_rgba(61,252,155,.5)] transition disabled:opacity-60">
          <Send size={16} /> {state === 'sending' ? 'Deploying message…' : 'Approve deploy'}
        </button>
        {state === 'sent' && <p className="font-mono text-sm text-ok">200 OK · message received. I will reply within a day.</p>}
        {state === 'error' && <p className="font-mono text-sm text-hot">502 · couldn't send. Email me directly at {profile.email}.</p>}
      </form>
    </div>
  )
}
