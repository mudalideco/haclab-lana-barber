'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ExternalLink } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const PRESS_ITEMS = [
  {
    publication: 'BigEye.ug',
    headline: 'Lana Barber — The Mastermind Behind Uganda\'s Freshest Haircuts',
    url: 'https://bigeye.ug/lana-barber-the-mastermind-behind-ugandas-freshest-haircuts/',
    date: 'April 2025',
  },
  {
    publication: 'TowerPostNews',
    headline: 'Lana Barber: Shaping Culture, One Style at a Time',
    url: 'https://thetowerpost.com/2025/04/18/lana-barber-the-mastermind-behind-ugandas-freshest-haircuts/',
    date: 'April 2025',
  },
  {
    publication: 'The Eye Magazine',
    headline: 'Directory Listing — Lana Barber, Kampala\'s Premier Grooming Salon',
    url: 'https://theeye.ug/digital-magazines/jan-march-2025/',
    date: 'Jan-Mar 2025',
  },
]

export function PressMedia() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.press-card'), {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundColor: '#0F0F0F' }} />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            Press & Media
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              As Seen In
            </SplitReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {PRESS_ITEMS.map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="press-card group p-6 rounded-lg border transition-all duration-300"
              style={{
                backgroundColor: '#1A1A1A',
                borderColor: '#2A2A2A',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(212, 168, 83, 0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#2A2A2A'
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs uppercase tracking-wider font-semibold"
                  style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
                >
                  {item.publication}
                </span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: '#A09888' }} />
              </div>
              <h3
                className="text-sm font-semibold leading-relaxed mb-2 group-hover:underline"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {item.headline}
              </h3>
              <span
                className="text-xs"
                style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
              >
                {item.date}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
