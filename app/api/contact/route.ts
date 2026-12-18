import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

type ContactBody = { name?: unknown; email?: unknown; message?: unknown; website?: unknown }

export async function POST(request: Request) {
  let body: ContactBody
  try {
    body = await request.json() as ContactBody
  } catch {
    return NextResponse.json({ error: 'Please submit a valid message.' }, { status: 400 })
  }

  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ error: 'Unable to process this message.' }, { status: 400 })
  }
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (name.length < 2 || name.length > 120) return NextResponse.json({ error: 'Please provide a name between 2 and 120 characters.' }, { status: 400 })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  if (message.length < 10 || message.length > 5000) return NextResponse.json({ error: 'Please provide a message between 10 and 5000 characters.' }, { status: 400 })

  const apiKey = process.env.RESEND_API_KEY
  const mailtoUrl = `mailto:${process.env.CONTACT_TO_EMAIL || 'vaib.raksh@gmail.com'}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`
  if (!apiKey) return NextResponse.json({ mode: 'mailto', mailtoUrl })

  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.RESEND_FROM_EMAIL
  if (!to || !from) return NextResponse.json({ error: 'Contact email is not configured. Please use the direct email link.' }, { status: 503 })

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  })
  if (!response.ok) {
    console.error('Resend contact delivery failed:', response.status)
    return NextResponse.json({ error: 'Email delivery failed. Please use the direct email link.' }, { status: 502 })
  }
  return NextResponse.json({ mode: 'sent' })
}
