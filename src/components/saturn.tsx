'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const SaturnCanvas = dynamic(() => import('./saturn-canvas'), { ssr: false })

type SaturnSceneProps = {
  className?: string
  tourStep?: number | null
  onWebglAvailable?: (available: boolean) => void
}

function SaturnFallback() {
  return (
    <svg aria-hidden="true" className="saturn-fallback" viewBox="0 0 500 360">
      <defs>
        <radialGradient id="planet" cx="30%" cy="28%">
          <stop offset="0" stopColor="#625a70" />
          <stop offset=".38" stopColor="#24202e" />
          <stop offset=".78" stopColor="#100e18" />
          <stop offset="1" stopColor="#05040a" />
        </radialGradient>
        <linearGradient id="rings" x1="0" x2="1">
          <stop offset="0" stopColor="#9b82ca" stopOpacity=".55" />
          <stop offset=".45" stopColor="#d7c6ee" stopOpacity=".86" />
          <stop offset="1" stopColor="#e8c07a" stopOpacity=".7" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="15" /></filter>
        <filter id="planet-glow"><feGaussianBlur stdDeviation="11" /></filter>
      </defs>
      <ellipse cx="250" cy="183" rx="190" ry="62" fill="none" stroke="#a56be4" strokeOpacity=".2" strokeWidth="34" filter="url(#glow)" transform="rotate(-16 250 183)" />
      <ellipse cx="250" cy="183" rx="190" ry="62" fill="none" stroke="url(#rings)" strokeWidth="19" transform="rotate(-16 250 183)" />
      <circle cx="250" cy="180" r="91" fill="none" stroke="#9d8ab8" strokeOpacity=".3" strokeWidth="10" filter="url(#planet-glow)" />
      <circle cx="250" cy="180" r="87" fill="url(#planet)" stroke="#cfbdf2" strokeOpacity=".82" strokeWidth="2" />
      <path d="M183 137a87 87 0 0 1 49-41M176 167h36M180 199h34" fill="none" stroke="#e1d1f4" strokeOpacity=".2" strokeWidth="5" />
      <path d="M70 181a190 62-16 0 0 360 0" fill="none" stroke="#f4d8ad" strokeOpacity=".72" strokeWidth="12" />
      <g fill="#c6bfd1" stroke="#f1eafd" strokeOpacity=".82" strokeWidth="1">
        <polygon points="70,48 82,40 93,51 87,67 73,63" />
        <polygon points="128,286 141,277 154,289 150,304 134,306" />
        <polygon points="399,34 414,27 427,37 422,53 405,56" />
        <polygon points="437,253 449,245 462,257 457,272 442,275" />
        <polygon points="38,197 48,186 61,192 60,208 47,215" />
        <polygon points="329,316 342,305 355,313 352,330 336,333" />
        <polygon points="180,25 191,18 204,28 200,43 185,46" />
        <polygon points="465,119 477,111 488,121 484,137 470,140" />
      </g>
      <g fill="#80758f" opacity=".74">
        <polygon points="78,48 88,51 87,67 73,63" />
        <polygon points="141,277 154,289 150,304 139,295" />
        <polygon points="414,27 427,37 422,53 411,44" />
        <polygon points="449,245 462,257 457,272 447,260" />
        <polygon points="191,18 204,28 200,43 190,35" />
      </g>
      <circle cx="370" cy="76" r="3" fill="#fff" /><circle cx="100" cy="264" r="2" fill="#d8c6ff" />
    </svg>
  )
}

export function SaturnScene({ className = '', tourStep = null, onWebglAvailable }: SaturnSceneProps) {
  const [webgl, setWebgl] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let available = false
      try {
        const lowPower = (navigator.hardwareConcurrency || 8) < 4
        if (!reduceMotion && !window.matchMedia('(max-width: 700px)').matches && !lowPower) {
          const canvas = document.createElement('canvas')
          available = Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        }
      } catch {
        available = false
      }
      setWebgl(available)
      onWebglAvailable?.(available)
    })
    return () => cancelAnimationFrame(frame)
  }, [onWebglAvailable, reduceMotion])

  return (
    <div aria-label="A softly rotating, ringed Saturn illustration" className={`saturn-stage ${className}`} role="img">
      {webgl && !reduceMotion ? <SaturnCanvas asteroidCount={(navigator.hardwareConcurrency || 8) < 8 ? 18 : 32} tourStep={tourStep} /> : <SaturnFallback />}
      <span className="saturn-caption">SATURN · 6TH PLANET · 1 ORBIT AT A TIME</span>
    </div>
  )
}
