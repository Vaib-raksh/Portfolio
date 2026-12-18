'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export function SpaceEffects() {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const nearStars = useTransform(scrollY, [0, 1600], [0, -90])
  const farStars = useTransform(scrollY, [0, 1600], [0, -36])

  useEffect(() => {
    if (reduceMotion) {
      const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'auto' })
      window.addEventListener('site:scroll-top', scrollToTop)
      return () => window.removeEventListener('site:scroll-top', scrollToTop)
    }
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false })
    const scrollToTop = () => lenis.scrollTo(0, { duration: 1.05 })
    window.addEventListener('site:scroll-top', scrollToTop)
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('site:scroll-top', scrollToTop)
      lenis.destroy()
    }
  }, [reduceMotion])

  return <div aria-hidden="true" className="space-backdrop"><motion.div className="parallax-layer" style={{ y: reduceMotion ? 0 : farStars }}><div className="star-layer star-layer-one" /></motion.div><motion.div className="parallax-layer" style={{ y: reduceMotion ? 0 : nearStars }}><div className="star-layer star-layer-two" /></motion.div><div className="nebula nebula-one" /><div className="nebula nebula-two" /><span className="shooting-star" /></div>
}
