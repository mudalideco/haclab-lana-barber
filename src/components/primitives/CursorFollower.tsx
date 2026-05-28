'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function CursorFollower() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (dot.current) {
        gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0 })
      }
      if (ring.current) {
        gsap.to(ring.current, { x: e.clientX, y: e.clientY, duration: 0.18, ease: 'power2.out' })
      }
    }

    const onEnter = () => {
      if (ring.current) gsap.to(ring.current, { scale: 2.5, duration: 0.3 })
    }

    const onLeave = () => {
      if (ring.current) gsap.to(ring.current, { scale: 1, duration: 0.3 })
    }

    window.addEventListener('mousemove', onMove)
    const interactiveEls = document.querySelectorAll('a, button')
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ backgroundColor: '#D4A853' }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed z-[9998] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{ borderColor: '#D4A853' }}
      />
    </>
  )
}
