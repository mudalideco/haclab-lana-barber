'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { MapPin, Clock, Phone } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

export function Location() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.loc-anim'), {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section id="location" ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundColor: '#0F0F0F' }} />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            Visit Us
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Find Lana Barber
            </SplitReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="loc-anim rounded-lg overflow-hidden border" style={{ borderColor: '#2A2A2A', minHeight: '350px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.654!2d32.614!3d0.341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMjAnMjcuNiJOIDMywrAzNic1MC40IkU!5e0!3m2!1sen!2sug!4v1"
              width="100%"
              height="100%"
              style={{ minHeight: '350px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lana Barber Location Map"
            />
          </div>

          {/* Info */}
          <div className="loc-anim space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-lg border" style={{ backgroundColor: '#1A1A1A', borderColor: '#2A2A2A' }}>
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#D4A853' }} />
              <div>
                <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Address
                </h4>
                <p className="text-sm" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
                  Three Sisters Building, Ntinda<br />
                  Kampala, Uganda
                </p>
                <p className="text-xs mt-1" style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}>
                  Opposite Ntinda Shopping Centre
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-lg border" style={{ backgroundColor: '#1A1A1A', borderColor: '#2A2A2A' }}>
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#D4A853' }} />
              <div>
                <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Opening Hours
                </h4>
                <div className="space-y-1 text-sm" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
                  <p>Monday — Saturday: <span className="text-foreground">9:00 AM — 8:00 PM</span></p>
                  <p>Sunday: <span className="text-foreground">11:00 AM — 5:00 PM</span></p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-lg border" style={{ backgroundColor: '#1A1A1A', borderColor: '#2A2A2A' }}>
              <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#D4A853' }} />
              <div>
                <h4 className="font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Contact
                </h4>
                <a
                  href="tel:+256706178804"
                  className="text-sm hover:underline"
                  style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
                >
                  +256 706 178 804
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/256706178804"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <button
                className="w-full py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300"
                style={{
                  backgroundColor: '#D4A853',
                  color: '#0A0A0A',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C99A3B'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#D4A853'
                }}
              >
                Get Directions via WhatsApp
              </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
