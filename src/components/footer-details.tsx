'use client'

import { useEffect, useState } from 'react'
import { footerConfig } from '@/content/site'

const buildTime = Date.parse(process.env.NEXT_PUBLIC_BUILD_TIME || '')

function timeAgo(now: number) {
  const elapsedSeconds = Math.max(0, Math.floor((now - buildTime) / 1000))
  if (elapsedSeconds < 60) return 'just now'
  if (elapsedSeconds < 3600) return `${Math.floor(elapsedSeconds / 60)}m ago`
  if (elapsedSeconds < 86400) return `${Math.floor(elapsedSeconds / 3600)}h ago`
  return `${Math.floor(elapsedSeconds / 86400)}d ago`
}

export function FooterDetails() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const update = () => setNow(Date.now())
    const frame = requestAnimationFrame(update)
    const interval = window.setInterval(update, 1000)
    return () => {
      cancelAnimationFrame(frame)
      window.clearInterval(interval)
    }
  }, [])

  const clock = now === null
    ? '--:--:--'
    : new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now)

  return (
    <div className="footer-meta-grid">
      <section className="footer-meta-column" aria-label="Location">
        <h3>LOCATION</h3>
        <p>{footerConfig.locationLabel}</p>
        <p>{footerConfig.locationCity}</p>
        <p className="footer-clock"><time dateTime={now === null ? undefined : new Date(now).toISOString()}>{clock}</time> IST</p>
      </section>
      <section className="footer-meta-column" aria-label="Availability status">
        <h3>STATUS</h3>
        <p className="availability"><i aria-hidden="true" />{footerConfig.statusText}</p>
        <p className="footer-updated">Updated {now === null || !Number.isFinite(buildTime) ? '—' : timeAgo(now)}</p>
      </section>
    </div>
  )
}
