import type { Metadata } from 'next'
import { StackOrbit } from '@/components/site'
import { Section } from '@/components/site'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Tech stack', description: 'Tools and technologies Vaibhavi uses across programming, data, machine learning, and computer vision.' }

export default function StackPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow"><i />TOOLS IN MY ORBIT</span>
        <h1>A stack that’s<br /><em>still expanding.</em></h1>
        <p className="page-lede">A practical map of the languages, tools, and methods I’m learning and applying. No skill bars—just the work and the tools behind it.</p>
      </section>
      <Section className="stack-section"><StackOrbit groups={site.stack} /><p className="stack-note">Java is listed as basics; familiarity is not a proficiency score.</p></Section>
    </>
  )
}
