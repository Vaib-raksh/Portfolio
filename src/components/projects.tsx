'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import type { Project } from '@/content/site'

export function ProjectCover({ project }: { project: Project }) {
  return (
    <div aria-label={`${project.title} visual placeholder`} className={`project-cover cover-${project.accent}`} role="img">
      <div className="cover-orbit cover-orbit-a" /><div className="cover-orbit cover-orbit-b" />
      <div className="cover-planet"><span>{project.slug === 'ritam' ? 'R' : project.slug === 'aaharwise' ? 'A' : 'D'}</span></div>
      <span className="cover-caption">PROJECT / {project.category.toUpperCase()}</span>
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-${project.accent}`}>
      <Link aria-label={`Read case study: ${project.title}`} className="project-card-image" href={`/projects/${project.slug}`}>
        <ProjectCover project={project} />
      </Link>
      <div className="project-card-copy">
        <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="project-actions">
          <Link className="card-link" href={`/projects/${project.slug}`}>Case study <ArrowUpRight size={14} /></Link>
          {project.liveDemo && <a aria-label={`Live demo for ${project.title}`} className="icon-link" href={project.liveDemo} rel="noreferrer" target="_blank"><ExternalLink size={16} /></a>}
          {project.github && <a aria-label={`GitHub repository for ${project.title}`} className="icon-link" href={project.github} rel="noreferrer" target="_blank"><Github size={16} /></a>}
        </div>
      </div>
    </article>
  )
}

export function ProjectFilters({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [active, setActive] = useState('All')
  const filtered = useMemo(() => active === 'All' ? projects : projects.filter((project) => project.category === active), [active, projects])

  return (
    <>
      <div aria-label="Filter projects by category" className="filter-list" role="group">
        {categories.map((category) => <button aria-pressed={active === category} className={active === category ? 'filter-chip active' : 'filter-chip'} key={category} onClick={() => setActive(category)} type="button">{category}</button>)}
      </div>
      <div className="projects-grid">{filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </>
  )
}
