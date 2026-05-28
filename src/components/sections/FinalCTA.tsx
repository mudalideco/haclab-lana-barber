'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Phone, MessageCircle } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.cta-anim'), {
      opacity: 0,
      y: 25,
      stagger: 0.15,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true }
    })
  }, [])

  return (
    <section id="contact" ref={ref} className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1567894340315-735d7c361db7?w=1920&q=80')",
            filter: 'brightness(0.15) saturate(1.1)',
          }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #0A0A0A 0%, transparent 40%, transparent 60%, #0A0A0A 100%)',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="cta-anim">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            Book Now
          </span>
        </div>

        <h2
          className="cta-anim font-heading text-[clamp(2rem,5vw,4rem)] font-bold mt-4 mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Ready for Your<br />
          <span style={{ color: '#D4A853' }}>Best Cut?</span>
        </h2>

        <p
          className="cta-anim text-base sm:text-lg max-w-xl mx-auto mb-10"
          style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
        >
          Book your appointment today and experience why Lana Barber is Kampala&apos;s most sought-after grooming destination.
        </p>

        <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/256706178804"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton>
              <button
                className="px-10 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 flex items-center gap-2"
                style={{
                  backgroundColor: '#D4A853',
                  color: '#0A0A0A',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 4px 25px rgba(212, 168, 83, 0.3)',
                }}
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </button>
            </MagneticButton>
          </a>
          <a href="tel:+256706178804">
            <button
              className="px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 border flex items-center gap-2"
              style={{
                borderColor: '#D4A853',
                color: '#D4A853',
                backgroundColor: 'transparent',
                fontFamily: 'var(--font-body)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(212, 168, 83, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <Phone className="w-5 h-5" />
              +256 706 178 804
            </button>
          </a>
        </div>
      </div>
    </section>
  )
}
