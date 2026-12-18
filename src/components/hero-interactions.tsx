'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { site } from '@/content/site'
import { SaturnScene } from '@/components/saturn'
import avatarImage from '../../public/images/vaibhavi-avatar.webp'
import portraitImage from '../../public/images/vaibhavi-portrait.webp'

export function GhostWords({ words, className = '' }: { words: string[]; className?: string }) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const driftLeft = useTransform(scrollYProgress, [0, 1], [0, -150])
  const driftRight = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <div aria-hidden="true" className={`ghost-word-layer ${className}`}>
      {words.map((word, index) => (
        <motion.div className="ghost-word-row" key={word} style={{ x: reduceMotion ? 0 : index % 2 ? driftRight : driftLeft }}>
          <div className={`ghost-word-track ghost-word-track-${index % 2}`}>
            <span>{`${word} · ${word} · ${word} · `}</span><span>{`${word} · ${word} · ${word} · `}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function FloatingSkillChips({ skills }: { skills: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let active = !('IntersectionObserver' in window)
    let frame = 0
    container.classList.toggle('chips-paused', !active)

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
        active = entry.isIntersecting
        container.classList.toggle('chips-paused', !active)
        if (!active && frame) {
          cancelAnimationFrame(frame)
          frame = 0
        }
      }, { threshold: 0.05 })
      : null
    observer?.observe(container)

    const onPointerMove = (event: PointerEvent) => {
      if (!active || event.pointerType === 'touch' || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const bounds = container.getBoundingClientRect()
        const px = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5
        const py = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5
        container.querySelectorAll<HTMLElement>('.floating-chip').forEach((chip, index) => {
          const weight = ((index % 4) + 1) * 3
          chip.style.transform = `translate3d(${(-px * weight).toFixed(1)}px, ${(-py * weight).toFixed(1)}px, 0)`
        })
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      observer?.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-label="Featured technologies" className="floating-skill-chips" ref={containerRef}>
      {skills.map((skill, index) => (
        <span className={`floating-chip floating-chip-${index}`} key={skill}>
          <span className="floating-chip-pill" style={{ animationDelay: `${index * -0.43}s` }}>{skill}</span>
        </span>
      ))}
    </div>
  )
}

function HeroDockAvatar() {
  const { scrollY } = useScroll()
  const top = useTransform(scrollY, [0, 240], [142, 20])
  const scale = useTransform(scrollY, [0, 240], [1, 0.48])
  const opacity = useTransform(scrollY, [0, 520], [0, 1])

  return (
    <motion.div aria-hidden="true" className="hero-avatar" style={{ top, scale, opacity }}>
      <span className="hero-avatar-frame">
        <Image
          alt=""
          className="hero-avatar-image"
          fill
          placeholder="blur"
          loading="lazy"
          sizes="84px"
          src={avatarImage}
        />
      </span>
      <span aria-hidden="true" className="hero-avatar-ring" />
    </motion.div>
  )
}

function ExpressDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onOpenChange(false)
    }
  }

  return (
    <dialog
      aria-labelledby="express-title"
      aria-modal="true"
      className="hero-dialog"
      onCancel={() => onOpenChange(false)}
      onClose={() => onOpenChange(false)}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
      ref={dialogRef}
    >
      <div className="dialog-panel glass-card">
        <button aria-label="Close quick introduction" className="dialog-close" onClick={() => onOpenChange(false)} type="button"><X size={18} /></button>
        <div className="express-profile">
          <Image alt={site.imageAlt} className="express-avatar" height={48} loading="lazy" placeholder="blur" sizes="48px" src={avatarImage} width={48} />
          <span>{site.name}</span>
        </div>
        <span className="eyebrow"><i />EXPRESS ORBIT</span>
        <h2 id="express-title">EXPRESS: 30-SECOND VERSION</h2>
        <div className="express-intro">{site.express.intro.map((line) => <p key={line}>{line}</p>)}</div>
        <ul className="express-highlights">{site.express.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        <h3>THREE PROJECTS</h3>
        <div className="express-projects">
          {site.projects.map((project) => (
            <article key={project.slug}>
              <Link href={`/projects/${project.slug}`} onClick={() => onOpenChange(false)}>{project.title}<ArrowUpRight size={13} /></Link>
              <div>
                {project.liveDemo && <a href={project.liveDemo} rel="noreferrer" target="_blank">Live demo</a>}
                {project.github && <a href={project.github} rel="noreferrer" target="_blank">GitHub</a>}
                {!project.liveDemo && !project.github && <span>Case study</span>}
              </div>
            </article>
          ))}
        </div>
        <div className="express-actions">
          <a className="button button-primary" href={`mailto:${site.email}`}><Mail size={14} /> Email</a>
          <a className="button button-quiet" href={site.links.linkedin} rel="noreferrer" target="_blank">LinkedIn <ArrowUpRight size={14} /></a>
          <Link className="express-full-tour" href="/journey" onClick={() => onOpenChange(false)}>Prefer the full tour? <ArrowRight size={14} /></Link>
        </div>
      </div>
    </dialog>
  )
}

function OrbitTourDialog({ open, step, onStep, onOpenChange }: {
  open: boolean
  step: number
  onStep: (step: number) => void
  onOpenChange: (open: boolean) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const stop = site.tourStops[step]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onOpenChange(false)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      onStep(Math.min(step + 1, site.tourStops.length - 1))
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onStep(Math.max(step - 1, 0))
    }
  }

  return (
    <dialog
      aria-labelledby="tour-title"
      aria-modal="true"
      className="hero-dialog tour-dialog"
      onCancel={() => onOpenChange(false)}
      onClose={() => onOpenChange(false)}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
      ref={dialogRef}
    >
      <div className="dialog-panel glass-card tour-card">
        <button aria-label="Exit orbit tour" className="dialog-close" onClick={() => onOpenChange(false)} type="button"><X size={18} /></button>
        <span className="eyebrow"><i />ORBIT TOUR · {String(step + 1).padStart(2, '0')} / {String(site.tourStops.length).padStart(2, '0')}</span>
        <h2 id="tour-title">{stop.title}</h2>
        <p className="tour-teaser">{stop.teaser}</p>
        <Link className="button button-primary tour-go-link" href={stop.href} onClick={() => onOpenChange(false)}>Go to page <ArrowRight size={15} /></Link>
        <div aria-label={`Stop ${step + 1} of ${site.tourStops.length}`} className="tour-progress">
          {site.tourStops.map((item, index) => <button aria-current={index === step ? 'step' : undefined} aria-label={`Go to ${item.title} stop`} className={index === step ? 'tour-progress-dot active' : 'tour-progress-dot'} key={item.href} onClick={() => onStep(index)} type="button" />)}
        </div>
        <div className="tour-controls">
          <button className="button button-quiet" disabled={step === 0} onClick={() => onStep(step - 1)} type="button">Back</button>
          <button className="button button-quiet" onClick={() => step === site.tourStops.length - 1 ? onOpenChange(false) : onStep(step + 1)} type="button">{step === site.tourStops.length - 1 ? 'Finish' : 'Next'}</button>
        </div>
        <p className="tour-key-hint">Use ← / → to explore · Esc to exit</p>
      </div>
    </dialog>
  )
}

export function HeroExperience() {
  const [expressOpen, setExpressOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)
  const [tourStep, setTourStep] = useState(0)
  const [webglAvailable, setWebglAvailable] = useState(false)
  const reduceMotion = useReducedMotion()
  const handleWebglAvailable = useCallback((available: boolean) => setWebglAvailable(available), [])

  const startTour = () => {
    setTourStep(0)
    setTourOpen(true)
  }
  const closeTour = (open: boolean) => {
    setTourOpen(open)
    if (!open) setTourStep(0)
  }

  return (
    <section aria-label="Introduction" className="hero-editorial">
      <GhostWords className="hero-ghost-words" words={site.hero.ghostWords} />
      <SaturnScene
        className="hero-saturn-scene"
        onWebglAvailable={handleWebglAvailable}
        tourStep={webglAvailable && !reduceMotion && tourOpen ? tourStep : null}
      />
      <FloatingSkillChips skills={site.hero.chips} />
      <article className="hero-profile-card glass-card">
        <div className="hero-profile-photo">
          <span className="hero-profile-photo-frame">
            <Image
              alt={site.imageAlt}
              className="hero-profile-image"
              fill
              placeholder="blur"
              priority
              sizes="(max-width: 600px) 82vw, (max-width: 900px) 36vw, 360px"
              src={portraitImage}
            />
            <span aria-hidden="true" className="hero-profile-photo-overlay" />
          </span>
          <span aria-hidden="true" className="hero-profile-ring" />
        </div>
        <div className="hero-profile-copy">
          <span className="eyebrow"><i />AI / ML · BENGALURU</span>
          <h1>{site.name}</h1>
          <p><strong>Vaibhavi</strong>{site.hero.blurb}</p>
          <nav aria-label="Profile links" className="hero-profile-links">
            <a download href="/resume.pdf">Résumé</a><span aria-hidden="true">·</span>
            <a href={site.links.linkedin} rel="noreferrer" target="_blank">LinkedIn</a><span aria-hidden="true">·</span>
            <a href={site.links.github} rel="noreferrer" target="_blank">GitHub</a><span aria-hidden="true">·</span>
            <a href={`mailto:${site.email}`}>Email</a>
          </nav>
          <div className="hero-profile-actions">
            <button className="hero-primary-action" onClick={startTour} type="button">TAKE THE ORBIT TOUR <ArrowRight size={16} /></button>
            <button className="hero-glass-action" onClick={() => setExpressOpen(true)} type="button">EXPRESS: 30-SECOND VERSION</button>
            <Link className="hero-text-action" href="/projects">VIEW PROJECTS <ArrowUpRight size={13} /></Link>
          </div>
        </div>
      </article>
      <HeroDockAvatar />

      <div className="hero-scroll-caption"><span>SCROLL DOWN</span><ArrowDown size={13} /></div>
      <div aria-hidden="true" className="hero-scroll-pill"><span /></div>

      <ExpressDialog open={expressOpen} onOpenChange={setExpressOpen} />
      <OrbitTourDialog open={tourOpen} step={tourStep} onStep={setTourStep} onOpenChange={closeTour} />
    </section>
  )
}
