import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { notFound } from 'next/navigation'
import { ProjectCover } from '@/components/projects'
import { Card, Section } from '@/components/site'
import { site } from '@/content/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return site.projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = site.projects.find((item) => item.slug === slug)
  return project ? { title: project.title, description: project.summary } : { title: 'Project not found' }
}

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params
  const project = site.projects.find((item) => item.slug === slug)
  if (!project) notFound()

  return (
    <>
      <section className="page-hero case-hero">
        <Link className="back-link" href="/projects"><ArrowLeft size={15} /> All projects</Link>
        <span className="eyebrow"><i />{project.category} · CASE STUDY</span>
        <h1>{project.title}</h1>
        <p className="page-lede">{project.summary}</p>
      </section>
      <Section className="case-section">
        <ProjectCover project={project} />
        <div className="case-layout">
          <div className="case-copy">
            <span className="eyebrow">THE PROBLEM</span><p>{project.problem}</p>
            <span className="eyebrow">WHAT I BUILT</span><p>{project.built}</p>
            <span className="eyebrow">FEATURES</span><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </div>
          <aside className="case-aside">
            <Card><span className="eyebrow">STATUS</span><p>{project.status}</p><span className="eyebrow">TECH STACK</span><div className="chip-cluster">{project.stack.map((item) => <span className="skill-chip" key={item}>{item}</span>)}</div></Card>
            <div className="case-links">
              {project.liveDemo && <a className="button button-primary" href={project.liveDemo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={14} /></a>}
              {project.github && <a className="button button-quiet" href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={14} /></a>}
            </div>
          </aside>
        </div>
        <p className="placeholder-footnote">{project.imageTodo}</p>
        <Link className="text-arrow" href="/projects">Back to projects <ArrowUpRight size={15} /></Link>
      </Section>
    </>
  )
}
