'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PUBLICATIONS = [
  { name: 'BigEye.ug', label: 'Featured In' },
  { name: 'TowerPostNews', label: 'Press Feature' },
  { name: 'The Eye Magazine', label: 'Directory Listing' },
]

export function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-12 border-y border-border" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p
          className="text-center text-xs uppercase tracking-[0.15em] mb-6"
          style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
        >
          As Featured In
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {PUBLICATIONS.map((pub) => (
            <div key={pub.name} className="flex flex-col items-center gap-1">
              <span
                className="text-sm sm:text-base font-semibold tracking-wide"
                style={{ color: '#F5F0E8', fontFamily: 'var(--font-heading)' }}
              >
                {pub.name}
              </span>
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
              >
                {pub.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
