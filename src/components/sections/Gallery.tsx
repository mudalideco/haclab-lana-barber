'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=600&q=80',
    alt: 'Professional barber cutting hair with precision scissors',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f442789cf?w=600&q=80',
    alt: 'Modern barbershop interior with stylish decor',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1567894340315-735d7c361db7?w=600&q=80',
    alt: 'Beard trim and lineup detail',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1596728325488-58c87691e9af?w=600&q=80',
    alt: 'Creative hair design fade pattern',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1634302086882-87d3c16e7c24?w=600&q=80',
    alt: 'Barber tools and products on counter',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1585747861115-d71e180d7945?w=600&q=80',
    alt: 'Hot towel shave treatment',
    span: '',
  },
]

export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const images = imagesRef.current.filter(Boolean)
    gsap.from(images, {
      opacity: 0,
      scale: 0.95,
      stagger: 0.08,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#gallery', start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-20 sm:py-28" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            The Portfolio
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Our Work Speaks
            </SplitReveal>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
            Every cut is a canvas. Every style is a statement.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              ref={(el) => { imagesRef.current[i] = el }}
              className={`relative overflow-hidden rounded-lg group ${img.span}`}
            >
              <div
                className="w-full h-full min-h-[200px] sm:min-h-[250px] bg-cover bg-center transition-all duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div
                className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center"
              >
                <div
                  className="w-10 h-10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"
                  style={{ backgroundColor: '#D4A853' }}
                >
                  <svg className="w-4 h-4" style={{ color: '#0A0A0A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
