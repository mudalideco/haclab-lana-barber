'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Music, Users, Sparkles } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.exp-item'), {
      opacity: 0,
      y: 25,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1585747861115-d71e180d7945?w=1920&q=80')",
            filter: 'brightness(0.2) saturate(1.1)',
          }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #0A0A0A 0%, transparent 20%, transparent 80%, #0A0A0A 100%)',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            The Vibe
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              More Than a Haircut
            </SplitReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="exp-item text-center p-8 rounded-lg" style={{ backgroundColor: 'rgba(26, 26, 26, 0.8)' }}>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
              style={{ backgroundColor: 'rgba(212, 168, 83, 0.15)' }}
            >
              <Music className="w-6 h-6" style={{ color: '#D4A853' }} />
            </div>
            <h3
              className="font-heading text-lg font-semibold mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Curated Soundtrack
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
              Every visit comes with a vibe. Hip-hop, Afrobeat, and R&B set the tone while you get transformed.
            </p>
          </div>

          <div className="exp-item text-center p-8 rounded-lg" style={{ backgroundColor: 'rgba(26, 26, 26, 0.8)' }}>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
              style={{ backgroundColor: 'rgba(212, 168, 83, 0.15)' }}
            >
              <Users className="w-6 h-6" style={{ color: '#D4A853' }} />
            </div>
            <h3
              className="font-heading text-lg font-semibold mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Culture House
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
              Walk in and you might bump into a trending TikToker, a chart-topping artist, or a brand ambassador.
            </p>
          </div>

          <div className="exp-item text-center p-8 rounded-lg" style={{ backgroundColor: 'rgba(26, 26, 26, 0.8)' }}>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
              style={{ backgroundColor: 'rgba(212, 168, 83, 0.15)' }}
            >
              <Sparkles className="w-6 h-6" style={{ color: '#D4A853' }} />
            </div>
            <h3
              className="font-heading text-lg font-semibold mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Signature Finish
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
              Not just a cut — an experience. Hot towel, precision finish, and a style that turns heads.
            </p>
          </div>
        </div>

        {/* Pull Quote */}
        <div className="mt-14 text-center max-w-2xl mx-auto">
          <p className="text-lg sm:text-xl italic leading-relaxed" style={{ color: '#A09888', fontFamily: 'var(--font-heading)' }}>
            &ldquo;A place where style, music, and creativity meet.&rdquo;
          </p>
          <div className="mt-4 h-px w-16 mx-auto" style={{ backgroundColor: '#D4A853' }} />
        </div>
      </div>
    </section>
  )
}
