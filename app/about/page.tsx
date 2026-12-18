import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDownToLine, Camera, GraduationCap, MapPin } from 'lucide-react'
import { Card, Reveal, Section, SectionHeading } from '@/components/site'
import { site } from '@/content/site'
import portraitImage from '../../public/images/vaibhavi-portrait.webp'

export const metadata: Metadata = { title: 'About', description: 'Meet Vaibhavi J Hiremath: an AI and machine learning student in Bengaluru.' }

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow"><i />A LITTLE ABOUT ME</span>
        <h1>Learning to see<br /><em>the bigger picture.</em></h1>
        <p className="page-lede">{site.summary}</p>
      </section>
      <Section className="about-section">
        <Reveal className="about-intro-card glass-card">
          <div className="about-intro-photo">
            <Image
              alt={site.imageAlt}
              className="about-intro-image"
              fill
              loading="lazy"
              placeholder="blur"
              sizes="(max-width: 700px) 82vw, (max-width: 1200px) 33vw, 420px"
              src={portraitImage}
            />
            <span aria-hidden="true" className="about-photo-violet-overlay" />
            <span aria-hidden="true" className="about-photo-ring-glow" />
          </div>
          <div className="about-intro-copy">
            <span className="eyebrow">ABOUT THIS ORBIT</span>
            <h2>{site.name}</h2>
            <p>{site.hero.positioning}</p>
            <nav aria-label="Quick links" className="about-inline-links">
              <a download href="/resume.pdf">Résumé</a><span aria-hidden="true">·</span>
              <a href={site.links.linkedin} rel="noreferrer" target="_blank">LinkedIn</a><span aria-hidden="true">·</span>
              <a href={site.links.github} rel="noreferrer" target="_blank">GitHub</a><span aria-hidden="true">·</span>
              <a href={`mailto:${site.email}`}>Email</a>
            </nav>
          </div>
        </Reveal>
        <div className="about-layout">
          <div className="about-story">
            <span className="eyebrow">MY STORY</span>
            <h2>One experiment<br />at a <em>time.</em></h2>
            <p>I’m a Computer Science and Engineering student specializing in AI and Machine Learning at CMR University in Bengaluru. I enjoy turning questions into small, testable systems—from exploring search-performance data to building computer-vision and generative-AI projects.</p>
            <p>My approach is curious and iterative: understand the problem, keep the evidence visible, and share what a prototype can—and cannot—do.</p>
            <div className="about-facts">
              <div><GraduationCap /><span>Education<strong>{site.education.degree}</strong><small>{site.education.university} · {site.education.years}</small></span></div>
              <div><span className="fact-mark">9.29</span><span>Academic record<strong>CGPA {site.education.cgpa}</strong></span></div>
              <div><MapPin /><span>Based in<strong>{site.location}</strong></span></div>
            </div>
            <a className="button button-quiet" download href="/resume.pdf"><ArrowDownToLine size={15} /> Download resume</a>
          </div>
        </div>
      </Section>
      <Section className="experience-section">
        <SectionHeading eyebrow="HOW I WORK" title={<>Evidence first,<br /><em>always.</em></>} />
        <Card className="experience-card">
          <div className="experience-heading"><span className="eyebrow">INTERNSHIP CASE STUDY</span><span>{site.experience.dates}</span></div>
          <h3>{site.experience.title}</h3>
          <ul>{site.experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          <p className="quiet-note">{site.experience.note}</p>
        </Card>
      </Section>
      <Section className="beyond-section">
        <div className="beyond-intro"><span className="eyebrow"><Camera size={15} />BEYOND CODE</span><h2>Leading with care.<br /><em>Looking closer.</em></h2><p>As President of the CMR University Photography Club, I bring people together around creativity. Photography is also a way to slow down, notice details, and tell a story with intention.</p></div>
        <div className="gallery-grid" aria-label="Photography gallery placeholders">
          {['Light & shadow', 'A moment in Bengaluru', 'TODO: add a photo'].map((label, index) => <div className={`gallery-placeholder gallery-${index + 1}`} key={label} role="img" aria-label={`${label} — image placeholder`}><span>{label}</span><small>PHOTO SLOT · TODO</small></div>)}
        </div>
      </Section>
    </>
  )
}
