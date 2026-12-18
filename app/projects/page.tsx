import type { Metadata } from 'next'
import { ProjectFilters } from '@/components/projects'
import { Section } from '@/components/site'
import { projectCategories, site } from '@/content/site'

export const metadata: Metadata = { title: 'Projects', description: 'Selected generative AI, computer vision, and data science projects by Vaibhavi J Hiremath.' }

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow"><i />SELECTED PROJECTS</span>
        <h1>Small ideas.<br /><em>Real momentum.</em></h1>
        <p className="page-lede">A growing collection of experiments and tools. Each project includes what it does, how it works, and what is still in progress.</p>
      </section>
      <Section className="projects-section">
        <ProjectFilters categories={projectCategories} projects={site.projects} />
        <p className="placeholder-footnote">Project covers are visual placeholders. TODO: replace each with a project screenshot or cover image.</p>
      </Section>
    </>
  )
}
