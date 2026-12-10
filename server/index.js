import 'dotenv/config'
import express from 'express'
import nodemailer from 'nodemailer'
import cors from 'cors'
import { appendFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const app = express()
const root = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 5174
const started = Date.now()
const hits = new Map()

// Email delivery: set SMTP_USER and SMTP_PASS in .env (see .env.example).
const mailer = process.env.SMTP_USER && process.env.SMTP_PASS
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null
const MAIL_TO = process.env.MAIL_TO || process.env.SMTP_USER
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

app.use(cors())
app.use(express.json({ limit: '20kb' }))

app.get('/api/status', (_req, res) => {
  res.json({ status: 'operational', uptimeSeconds: Math.round((Date.now() - started) / 1000) })
})

app.post('/api/contact', async (req, res) => {
  const ip = req.ip
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000)
  if (recent.length >= 3) return res.status(429).json({ error: 'slow down' })
  hits.set(ip, [...recent, now])

  const { name = '', email = '', company = '', message = '' } = req.body || {}
  const clean = (s, n) => String(s).trim().slice(0, n)
  if (!clean(name, 100) || !/^\S+@\S+\.\S+$/.test(email) || !clean(message, 4000)) {
    return res.status(400).json({ error: 'name, valid email and message are required' })
  }
  const entry = { at: new Date().toISOString(), name: clean(name, 100), email: clean(email, 200), company: clean(company, 200), message: clean(message, 4000) }
  // Always keep a local copy, then email it if SMTP is configured.
  await appendFile(path.join(root, 'messages.jsonl'), JSON.stringify(entry) + '\n').catch(() => {})
  if (mailer) {
    try {
      await mailer.sendMail({
        from: `"Portfolio contact" <${process.env.SMTP_USER}>`,
        to: MAIL_TO,
        replyTo: `"${entry.name.replace(/["\r\n]/g, '')}" <${entry.email}>`,
        subject: `New portfolio message from ${entry.name}${entry.company ? ` (${entry.company})` : ''}`,
        text: `Name: ${entry.name}\nEmail: ${entry.email}\nCompany: ${entry.company || '-'}\n\n${entry.message}`,
        html: `<p><b>Name:</b> ${esc(entry.name)}<br><b>Email:</b> ${esc(entry.email)}<br><b>Company:</b> ${esc(entry.company || '-')}</p><p style="white-space:pre-wrap">${esc(entry.message)}</p>`,
      })
    } catch (err) {
      console.error('email failed:', err.message)
      return res.status(502).json({ error: 'could not send' })
    }
  }
  console.log('new message from', entry.email, mailer ? '(emailed)' : '(saved locally, SMTP not set)')
  res.json({ ok: true })
})

const dist = path.join(root, '..', 'dist')
app.use(express.static(dist))
app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))

app.listen(PORT, () => console.log(`server on http://localhost:${PORT} · email ${mailer ? 'ON → ' + MAIL_TO : 'OFF (fill .env to turn on)'}`))
