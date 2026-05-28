'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Scissors } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll('.hero-char')
      tl.from(chars, {
        yPercent: 110,
        opacity: 0,
        stagger: 0.035,
        duration: 0.9,
      }, 0.3)
    }

    if (subRef.current) {
      tl.from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.7,
      }, 0.8)
    }

    if (ctaRef.current) {
      tl.from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
      }, 1.1)
    }
  }, [])

  const headline = "Not Just Cutting Hair. Shaping Culture."
  const chars = headline.split('').map((char, i) => (
    <span key={i} className="hero-char inline-block">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <ParallaxLayer depth={0.25} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1599351431202-1e0f442789cf?w=1920&q=80')",
            filter: 'brightness(0.3) saturate(1.2)',
          }}
        />
      </ParallaxLayer>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/90" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="h-px w-8" style={{ backgroundColor: '#D4A853' }} />
          <span
            className="text-xs uppercase tracking-[0.2em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            LANA BARBER · NTINDA, KAMPALA
          </span>
          <div className="h-px w-8" style={{ backgroundColor: '#D4A853' }} />
        </div>

        {/* Headline with character reveal */}
        <h1
          ref={headlineRef}
          className="font-heading text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.1] mb-6 overflow-hidden"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {chars}
        </h1>

        {/* Subheadline */}
        <p
          ref={subRef}
          className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10"
          style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
        >
          Premium grooming for those who demand the best. Celebrity barber to Kampala&apos;s finest
          — musicians, TikTokers, influencers, and brand ambassadors.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/256706178804"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton>
              <button
                className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-2"
                style={{
                  backgroundColor: '#D4A853',
                  color: '#0A0A0A',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 4px 20px rgba(212, 168, 83, 0.3)',
                }}
              >
                <Scissors className="w-4 h-4" />
                Book Appointment
              </button>
            </MagneticButton>
          </a>
          <a href="#gallery">
            <button
              className="px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 border"
              style={{
                borderColor: '#D4A853',
                color: '#D4A853',
                fontFamily: 'var(--font-body)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(212, 168, 83, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              View Gallery
            </button>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1.5"
          style={{ borderColor: 'rgba(212, 168, 83, 0.4)' }}>
          <div className="w-1.5 h-3 rounded-full"
            style={{ backgroundColor: '#D4A853' }} />
        </div>
      </div>
    </section>
  )
}
