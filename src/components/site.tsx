'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { footerConfig, site } from '@/content/site'
import { FooterDetails } from '@/components/footer-details'

const pages = [
  { href: '/', label: 'Home', moon: 'Titan' },
  { href: '/about', label: 'About', moon: 'Rhea' },
  { href: '/journey', label: 'Journey', moon: 'Enceladus' },
  { href: '/projects', label: 'Projects', moon: 'Dione' },
  { href: '/stack', label: 'Stack', moon: 'Iapetus' },
  { href: '/services', label: 'Services', moon: 'Mimas' },
  { href: '/contact', label: 'Contact', moon: 'Phoebe' },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <Link aria-label="Vaibhavi J Hiremath, home" className="wordmark" href="/">
        <span className="wordmark-mark">vh<span className="wordmark-orbit" aria-hidden="true">✦</span></span>
      </Link>
      <button
        aria-controls="primary-navigation"
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        ref={menuButton}
        type="button"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav aria-label="Primary navigation" className={open ? 'moon-nav is-open' : 'moon-nav'} id="primary-navigation">
        {pages.map((page) => (
          <Link
            aria-current={pathname === page.href || (page.href !== '/' && pathname.startsWith(`${page.href}/`)) ? 'page' : undefined}
            className="moon-link"
            href={page.href}
            key={page.href}
            onClick={() => setOpen(false)}
          >
            <span>{page.label}</span><small aria-hidden="true">{page.moon}</small>
          </Link>
        ))}
        <a className="resume-link" download href="/resume.pdf" onClick={() => setOpen(false)}><Download size={14} /> Resume</a>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL
  const reduceMotion = useReducedMotion()
  const socialLinks = [
    { label: 'GitHub', href: site.links.github },
    { label: 'LinkedIn', href: site.links.linkedin },
    ...(footerConfig.instagramUrl ? [{ label: 'Instagram', href: footerConfig.instagramUrl }] : []),
  ]

  return (
    <footer className="site-footer footer-expanded">
      <div className="footer-callout">
        <div>
          <span className="footer-kicker">Have an idea?</span>
          <Link className="footer-headline" href="/contact">LET&apos;S BUILD IT <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="footer-contact-actions">
          <a className="footer-outline-button" href={`mailto:${site.email}`}>EMAIL ME <ArrowUpRight size={14} /></a>
          {whatsappUrl
            ? <a className="footer-outline-button" href={whatsappUrl} rel="noreferrer" target="_blank">WHATSAPP <ArrowUpRight size={14} /></a>
            : <a className="footer-outline-button" href={site.links.linkedin} rel="noreferrer" target="_blank">LINKEDIN <ArrowUpRight size={14} /></a>}
        </div>
      </div>
      <div className="footer-divider" />
      <div className="footer-columns">
        <nav aria-label="Footer navigation" className="footer-navigation">
          {footerConfig.navigation.map((item, index) => (
            <Link href={item.href} key={item.href}>
              <span className="footer-nav-number">0{index + 1}</span>
              <span className="footer-nav-label">{item.label}</span>
              <span className="footer-moon" aria-hidden="true">{item.moon}</span>
            </Link>
          ))}
        </nav>
        <FooterDetails />
        <nav aria-label="Social links" className="footer-socials">
          <h3>SOCIALS</h3>
          {socialLinks.map((item) => <a href={item.href} key={item.label} rel="noreferrer" target="_blank">{item.label}<ArrowUpRight size={13} /></a>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {site.name}</span>
        <button className="back-top" onClick={() => window.dispatchEvent(new Event('site:scroll-top'))} type="button">BACK TO TOP ↑</button>
      </div>
      <motion.div
        className="footer-signature"
        initial={reduceMotion ? false : { opacity: 0, y: 38 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: reduceMotion ? 0 : 0.8, ease: 'easeOut' }}
      >
        <span aria-hidden="true">{footerConfig.signatureText}</span>
        <span className="visually-hidden">{footerConfig.signatureText}</span>
      </motion.div>
    </footer>
  )
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        animate={{ opacity: 1, y: 0 }}
        className="route-main"
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        key={pathname}
        transition={{ duration: reduceMotion ? 0 : 0.32, ease: 'easeOut' }}
      >
        <motion.div
          aria-hidden="true"
          className="ring-transition"
          animate={reduceMotion ? { opacity: 0 } : { scaleX: 1, opacity: 0 }}
          initial={reduceMotion ? false : { scaleX: 0, opacity: 0.75 }}
          transition={{ duration: reduceMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
        />
        {children}
      </motion.main>
    </AnimatePresence>
  )
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><i />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`content-section ${className}`}>{children}</section>
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <article className={`glass-card ${className}`}>{children}</article>
}

export function Button({ children, href, variant = 'primary', ...props }: {
  children: React.ReactNode
  href: string
  variant?: 'primary' | 'quiet'
}) {
  return <Link className={`button button-${variant}`} href={href} {...props}>{children}<ArrowUpRight size={15} /></Link>
}

export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: reduceMotion ? 0 : delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function OrbitTimeline({ milestones }: { milestones: Array<{ date: string; title: string; detail: string }> }) {
  const reduceMotion = useReducedMotion()
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 20%'] })
  const pathProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.3 })
  return (
    <div className={`timeline-orbit ${reduceMotion ? 'motion-off' : ''}`} ref={timelineRef}>
      <svg aria-hidden="true" className="timeline-ring-path" preserveAspectRatio="none" viewBox="0 0 1000 2000">
        <motion.path d="M500 0 C930 90 930 210 500 300 C70 390 70 510 500 600 C930 690 930 810 500 900 C70 990 70 1110 500 1200 C930 1290 930 1410 500 1500 C70 1590 70 1710 500 1800 C930 1890 930 1980 500 2000" pathLength={reduceMotion ? 1 : pathProgress} />
      </svg>
      {milestones.map((milestone, index) => (
        <Reveal className="timeline-entry" delay={Math.min(index * 0.035, 0.22)} key={`${milestone.date}-${milestone.title}`}>
          <span className="timeline-moon" aria-hidden="true" />
          <div className="timeline-date">{milestone.date}</div>
          <div className="timeline-card">
            <h3>{milestone.title}</h3>
            <p>{milestone.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export function StackOrbit({ groups }: { groups: Array<{ category: string; skills: string[] }> }) {
  return (
    <div className="stack-orbits">
      {groups.map((group, index) => (
        <Reveal className={`stack-orbit stack-orbit-${index % 4}`} delay={index * 0.04} key={group.category}>
          <span className="orbit-index">0{index + 1}</span>
          <h2>{group.category}</h2>
          <div className="chip-cluster">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
        </Reveal>
      ))}
    </div>
  )
}
