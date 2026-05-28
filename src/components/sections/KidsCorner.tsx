'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Baby } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

export function KidsCorner() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.kids-anim'), {
      opacity: 0,
      y: 25,
      stagger: 0.12,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-20 sm:py-28" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div className="kids-anim">
            <span
              className="text-xs uppercase tracking-[0.15em] font-medium"
              style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
            >
              Kids Corner
            </span>
            <h2
              className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-bold mt-3 mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <SplitReveal type="chars" stagger={0.025}>
                Fresh for the Little Ones
              </SplitReveal>
            </h2>

            <div className="space-y-4" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
              <p className="leading-relaxed">
                We know that cutting a child&apos;s hair requires patience, gentleness, and a friendly touch.
                Our kids&apos; haircut service is designed to make the experience fun and stress-free — for both
                parent and child.
              </p>
              <p className="leading-relaxed">
                From tidy school cuts to cool little fades, we treat every young client with the same precision
                and care as our adult clientele. Because fresh has no age limit.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Baby className="w-4 h-4" style={{ color: '#D4A853' }} />
              <span className="text-sm font-semibold" style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}>
                From 25K
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="kids-anim relative">
            <div className="relative z-10 rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=800&q=80')",
                }}
              />
            </div>
            <div
              className="absolute -bottom-3 -right-3 w-24 h-24 rounded-lg -z-0"
              style={{ backgroundColor: 'rgba(212, 168, 83, 0.1)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
