'use client'

import { type FormEvent, useState } from 'react'
import { ArrowUpRight, Send } from 'lucide-react'
import { site } from '@/content/site'

type Status = { kind: 'idle' | 'sending' | 'sent' | 'fallback' | 'error'; message?: string }

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' })
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${values.name || 'a visitor'}`)}&body=${encodeURIComponent(`From: ${values.name}\nEmail: ${values.email}\n\n${values.message}`)}`

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus({ kind: 'sending' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json() as { mode?: string; error?: string; mailtoUrl?: string }
      if (!response.ok) throw new Error(result.error || 'The message could not be sent.')
      if (result.mode === 'mailto' && result.mailtoUrl) {
        window.location.href = result.mailtoUrl
        setStatus({ kind: 'fallback', message: 'Your email app should open with this message ready to send.' })
        return
      }
      setStatus({ kind: 'sent', message: 'Thank you — your message has been sent.' })
      setValues({ name: '', email: '', message: '', website: '' })
    } catch (error) {
      setStatus({ kind: 'error', message: error instanceof Error ? error.message : 'The message could not be sent.' })
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input autoComplete="name" name="name" onChange={(event) => setValues({ ...values, name: event.target.value })} required value={values.name} /></label>
      <label>Email<input autoComplete="email" name="email" onChange={(event) => setValues({ ...values, email: event.target.value })} required type="email" value={values.email} /></label>
      <label>What would you like to explore?<textarea minLength={10} name="message" onChange={(event) => setValues({ ...values, message: event.target.value })} required rows={5} value={values.message} /></label>
      <div aria-hidden="true" className="honeypot"><label>Website<input autoComplete="off" name="website" onChange={(event) => setValues({ ...values, website: event.target.value })} tabIndex={-1} value={values.website} /></label></div>
      <button className="button button-primary" disabled={status.kind === 'sending'} type="submit">{status.kind === 'sending' ? 'Sending…' : <>Send a message <Send size={14} /></>}</button>
      {status.message && <p aria-live="polite" className={`form-message form-${status.kind}`}>{status.message}{status.kind === 'error' && <> <a href={mailto}>Open an email instead <ArrowUpRight size={13} /></a></>}</p>}
    </form>
  )
}
