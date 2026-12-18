import type { Metadata } from 'next'
import { ArrowUpRight, BrainCircuit, Eye, GraduationCap, LineChart } from 'lucide-react'
import Link from 'next/link'
import { Card, Reveal, Section, SectionHeading } from '@/components/site'
import { GhostWords } from '@/components/hero-interactions'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Services', description: 'Ways to work with Vaibhavi on machine learning, generative AI, computer vision, or tutoring.' }
const icons = [LineChart, BrainCircuit, Eye, GraduationCap]

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero services-hero">
        <GhostWords className="services-ghost-words" words={site.hero.ghostWords} />
        <span className="eyebrow"><i />WAYS TO WORK TOGETHER</span>
        <h1>Make a useful<br /><em>thing together.</em></h1>
        <p className="page-lede">Focused, honest collaboration for questions in AI, data, and learning.</p>
      </section>
      <Section className="services-section">
        <div className="service-grid">{site.services.map((service, index) => { const Icon = icons[index]; return <Reveal key={service.title}><Card className="service-card"><span className="service-icon"><Icon size={20} /></span><span className="service-index">0{index + 1}</span><h2>{service.title}</h2><p>{service.detail}</p></Card></Reveal> })}</div>
      </Section>
      <Section className="process-section">
        <SectionHeading eyebrow="A SIMPLE PROCESS" title={<>Clear steps.<br /><em>Shared context.</em></>} />
        <ol className="process-list">{site.process.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ol>
        <Link className="text-arrow" href="/contact">Tell me what you’re exploring <ArrowUpRight size={15} /></Link>
      </Section>
    </>
  )
}
