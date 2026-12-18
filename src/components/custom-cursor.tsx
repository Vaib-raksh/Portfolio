'use client'

import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const pointer = window.matchMedia('(pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let enabled = false
    let targetX = -100
    let targetY = -100
    let x = targetX
    let y = targetY
    let frame = 0

    const render = () => {
      x += (targetX - x) * 0.24
      y += (targetY - y) * 0.24
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      if (Math.abs(targetX - x) > 0.3 || Math.abs(targetY - y) > 0.3) {
        frame = requestAnimationFrame(render)
      } else {
        frame = 0
      }
    }

    const sync = () => {
      enabled = pointer.matches && !reduceMotion.matches
      document.body.classList.toggle('has-custom-cursor', enabled)
      if (!enabled) {
        cursor.classList.remove('is-visible', 'is-hovering', 'has-label')
        cursor.style.transform = 'translate3d(-100px, -100px, 0)'
        if (frame) cancelAnimationFrame(frame)
        frame = 0
      }
    }
    const move = (event: PointerEvent) => {
      if (!enabled) return
      targetX = event.clientX
      targetY = event.clientY
      cursor.classList.add('is-visible')
      if (!frame) frame = requestAnimationFrame(render)
      const target = event.target instanceof Element ? event.target.closest('a, button, .project-card') : null
      cursor.classList.toggle('is-hovering', Boolean(target))
      const overCard = Boolean(target?.closest('.project-card'))
      cursor.classList.toggle('has-label', overCard)
      if (labelRef.current) labelRef.current.textContent = overCard ? 'VIEW' : ''
    }
    const leave = (event: PointerEvent) => {
      if (event.relatedTarget === null) cursor.classList.remove('is-visible', 'is-hovering', 'has-label')
    }

    sync()
    pointer.addEventListener('change', sync)
    reduceMotion.addEventListener('change', sync)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave)
    return () => {
      pointer.removeEventListener('change', sync)
      reduceMotion.removeEventListener('change', sync)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
      document.body.classList.remove('has-custom-cursor')
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="custom-cursor" ref={cursorRef}>
      <span className="custom-cursor-dot" />
      <span className="custom-cursor-label" ref={labelRef} />
    </div>
  )
}
