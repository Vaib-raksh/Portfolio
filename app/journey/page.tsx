import type { Metadata } from 'next'
import { Card, OrbitTimeline, Reveal, Section, SectionHeading } from '@/components/site'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Journey', description: 'Education, experiences, awards, and programs in Vaibhavi’s AI and machine learning journey.' }

export default function JourneyPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow"><i />THE ORBITAL TIMELINE</span>
        <h1>Every chapter<br />shifts the <em>orbit.</em></h1>
        <p className="page-lede">A living record of the people, projects, and learning that have shaped my path so far.</p>
      </section>
      <Section className="timeline-section">
        <OrbitTimeline milestones={site.milestones} />
        <div className="timeline-note">THE NEXT CHAPTER IS STILL BEING WRITTEN</div>
      </Section>
      <Section className="awards-section">
        <SectionHeading eyebrow="RECOGNITION" title={<>A few bright<br /><em>moments.</em></>} />
        <div className="award-grid">{site.awards.map((award, index) => <Reveal key={award.title}><Card className="award-card"><span className="award-number">0{index + 1}</span><span className="award-year">{award.year}</span><h3>{award.title}</h3>{award.detail && <p>{award.detail}</p>}</Card></Reveal>)}</div>
      </Section>
      <Section className="certification-section">
        <SectionHeading eyebrow="COURSES & PROGRAMS" title="Learning in progress." description="Programs and certifications shared as provided." />
        <div className="certification-list">{site.certifications.map((cert) => <div className="cert-row" key={cert.title}><span>{cert.title}</span><span>{cert.issuer}{cert.detail ? ` · ${cert.detail}` : ''}</span><small>{cert.year || (cert.detail === 'Ongoing' ? 'Ongoing' : '')}</small></div>)}</div>
      </Section>
    </>
  )
}
