'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CLIENTS = [
  'Musicians', 'TikTokers', 'Influencers',
  'Brand Ambassadors', 'Athletes', 'TV Personalities',
  'Musicians', 'TikTokers', 'Influencers',
  'Brand Ambassadors', 'Athletes', 'TV Personalities',
]

export function CelebrityClientele() {
  const ref = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelector('.title-line'), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-16 overflow-hidden" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <div className="title-line text-center">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            Trusted by Kampala&apos;s Top Talent
          </span>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        <div
          ref={marqueeRef}
          className="flex whitespace-nowrap"
          style={{
            animation: 'marquee 25s linear infinite',
          }}
        >
          {CLIENTS.map((client, i) => (
            <span
              key={i}
              className="inline-block mx-8 text-lg sm:text-xl md:text-2xl font-semibold uppercase tracking-wide"
              style={{
                color: i % 2 === 0 ? '#F5F0E8' : '#D4A853',
                fontFamily: 'var(--font-body)',
                opacity: 0.7,
              }}
            >
              {client}
              <span className="mx-8" style={{ color: '#D4A853' }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
