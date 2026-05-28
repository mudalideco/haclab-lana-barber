'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const TESTIMONIALS = [
  {
    quote: 'Lanah is hands down the best barber in Kampala. His attention to detail is unmatched. Every cut is perfect.',
    name: 'Michael K.',
    title: 'Musician',
    rating: 5,
  },
  {
    quote: 'I\'ve been coming here for 3 years. Never a bad cut. The vibe is incredible too — music, culture, great energy.',
    name: 'Daniel S.',
    title: 'Content Creator',
    rating: 5,
  },
  {
    quote: 'Finally found a barber who understands my style. The fade is always perfect, and the hot towel finish is elite.',
    name: 'Joshua M.',
    title: 'Brand Ambassador',
    rating: 5,
  },
  {
    quote: 'My son loves coming here. They\'re so patient with kids and the cuts are always fresh. Highly recommend.',
    name: 'Patricia N.',
    title: 'Parent',
    rating: 5,
  },
]

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.testimonial-card'), {
      opacity: 0,
      x: -20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            What Kampala Says
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Client Voices
            </SplitReveal>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="testimonial-card p-6 sm:p-8 rounded-lg border"
              style={{
                backgroundColor: '#1A1A1A',
                borderColor: '#2A2A2A',
              }}
            >
              {/* Quote */}
              <div className="mb-4">
                <svg className="w-8 h-8 mb-2" style={{ color: '#D4A853' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-current" style={{ color: '#D4A853' }} />
                ))}
              </div>

              {/* Quote Text */}
              <p
                className="text-sm sm:text-base leading-relaxed mb-6"
                style={{ color: '#F5F0E8', fontFamily: 'var(--font-body)' }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold"
                  style={{ backgroundColor: 'rgba(212, 168, 83, 0.2)', color: '#D4A853' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: '#F5F0E8', fontFamily: 'var(--font-body)' }}
                  >
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
                    {t.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
