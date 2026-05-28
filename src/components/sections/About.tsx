'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.about-anim'), {
      opacity: 0,
      y: 25,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section id="about" ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="about-anim relative">
            <div
              className="relative z-10 rounded-lg overflow-hidden"
              style={{ aspectRatio: '4/5' }}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80')",
                }}
              />
            </div>
            {/* Gold border accent */}
            <div
              className="absolute -top-3 -left-3 -right-3 -bottom-3 rounded-lg -z-0"
              style={{ border: '1px solid rgba(212, 168, 83, 0.3)' }}
            />
          </div>

          {/* Content */}
          <div className="about-anim">
            <span
              className="text-xs uppercase tracking-[0.15em] font-medium"
              style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
            >
              The Barber
            </span>
            <h2
              className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <SplitReveal type="chars" stagger={0.025}>
                Meet Lanah
              </SplitReveal>
            </h2>

            <div className="space-y-4" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
              <p className="leading-relaxed">
                Lana Barber started as a vision — to bring world-class grooming to Kampala. Operating from the
                Three Sisters Building in Ntinda, what began as a single chair has grown into a culture house
                where style, music, and creativity meet.
              </p>
              <p className="leading-relaxed">
                Every cut tells a story, and every style is a statement. Lanah&apos;s work has been featured in
                music videos, campaigns, and TV appearances. From chart-topping musicians to trending TikTokers,
                his chair is where Kampala&apos;s influencers come to look their best.
              </p>
              <p className="leading-relaxed">
                This isn&apos;t just a barbershop. It&apos;s where culture gets shaped — one style at a time.
              </p>
            </div>

            <div className="mt-8">
              <p
                className="text-lg font-heading italic"
                style={{ color: '#D4A853', fontFamily: 'var(--font-heading)' }}
              >
                — Lanah, Founder
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
