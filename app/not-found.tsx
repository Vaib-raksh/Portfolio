import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="not-found-page">
      <span className="eyebrow"><i />404 · LOST IN ORBIT</span>
      <h1>This page drifted<br /><em>off course.</em></h1>
      <p>The destination isn’t on this map. Let’s head back to a known orbit.</p>
      <Link className="button button-primary" href="/"><ArrowLeft size={15} /> Return home</Link>
    </section>
  )
}
