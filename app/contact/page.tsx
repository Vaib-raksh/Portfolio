import type { Metadata } from 'next'
import { Github, Linkedin, Mail } from 'lucide-react'
import { ContactForm } from './contact-form'
import { Section } from '@/components/site'
import { site } from '@/content/site'

export const metadata: Metadata = { title: 'Contact', description: 'Contact Vaibhavi about an AI, machine learning, computer vision, or data project.' }

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow"><i />TRANSMISSION OPEN</span>
        <h1>Let’s find a<br /><em>good question.</em></h1>
        <p className="page-lede">Have a project idea, learning opportunity, or problem worth exploring? Send a note and tell me a little about it.</p>
      </section>
      <Section className="contact-section">
        <div className="contact-layout">
          <div className="contact-details">
            <span className="eyebrow">SAY HELLO</span>
            <a href={`mailto:${site.email}`}><Mail size={18} />{site.email}</a>
            <a href={site.links.linkedin} rel="noreferrer" target="_blank"><Linkedin size={18} />LinkedIn</a>
            <a href={site.links.github} rel="noreferrer" target="_blank"><Github size={18} />GitHub</a>
            <p>Based in {site.location}. Open to thoughtful collaboration.</p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  )
}
