import Link from 'next/link'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Button, Card, Reveal, Section, SectionHeading } from '@/components/site'
import { ProjectCard } from '@/components/projects'
import { GhostWords, HeroExperience } from '@/components/hero-interactions'
import { site } from '@/content/site'

export default function HomePage() {
  return (
    <>
      <HeroExperience />

      <Section className="highlight-section">
        <div className="highlight-row" aria-label="Highlights">
          <span><Sparkles size={16} /> Hackathon winner <small>Unmake · CMR University</small></span>
          <span><Sparkles size={16} /> Chancellor&apos;s Award <small>2024</small></span>
          <span><Sparkles size={16} /> ML internship <small>FlyRank.ai · 2026</small></span>
        </div>
      </Section>

      <Section className="home-featured">
        <div id="featured"><SectionHeading eyebrow="01 / selected work" title={<>Ideas that found<br /><em>their orbit.</em></>} description="A few projects exploring helpful AI, thoughtful interfaces, and computer vision." /></div>
        <div className="projects-grid featured-grid">{site.projects.slice(0, 2).map((project) => <Reveal key={project.slug}><ProjectCard project={project} /></Reveal>)}</div>
        <Link className="text-arrow" href="/projects">Explore all projects <ArrowUpRight size={16} /></Link>
      </Section>

      <Section className="home-services">
        <GhostWords className="services-ghost-words home-services-ghost" words={site.hero.ghostWords} />
        <div className="service-teaser">
          <div><SectionHeading eyebrow="02 / ways to collaborate" title={<>Good questions<br /><em>make good work.</em></>} description="From data exploration to a grounded AI prototype, let’s make something useful together." /><Button href="/services" variant="quiet">Explore services</Button></div>
          <Reveal><Card className="quote-card"><span className="quote-mark">“</span><p>Curiosity is a practice: ask, test, learn, and make the next version a little better.</p><span className="quote-credit">A WORKING PRINCIPLE</span></Card></Reveal>
        </div>
      </Section>
      <Section className="home-contact"><span className="eyebrow"><i />TRANSMISSION OPEN</span><h2>Have a thoughtful<br /><em>problem to solve?</em></h2><Link className="text-arrow" href="/contact">Let’s talk <ArrowUpRight size={16} /></Link></Section>
    </>
  )
}
