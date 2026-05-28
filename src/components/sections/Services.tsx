'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Scissors, Zap, Diamond, Sparkles, Feather, Heart, Baby } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    icon: Scissors,
    title: 'Premium Haircuts',
    desc: 'Precision cuts tailored to your face shape and lifestyle. Every detail matters.',
    price: 'From 50K',
    featured: true,
  },
  {
    icon: Zap,
    title: 'Fades & Tapers',
    desc: 'Our signature — from skin fades to mid tapers, executed with surgical precision.',
    price: 'From 40K',
    featured: false,
  },
  {
    icon: Diamond,
    title: 'Beard Trimming & Line Up',
    desc: 'Sharp angles. Clean lines. A beard that commands respect.',
    price: 'From 30K',
    featured: false,
  },
  {
    icon: Sparkles,
    title: 'Creative Hair Designs',
    desc: 'Custom patterns, logos, and artistic designs for the bold.',
    price: 'From 60K',
    featured: false,
  },
  {
    icon: Feather,
    title: 'Hot Towel Shaves',
    desc: 'The ultimate luxury — a straight-razor shave with hot towel treatment.',
    price: 'From 45K',
    featured: false,
  },
  {
    icon: Heart,
    title: 'Scalp Treatments',
    desc: 'Restore, nourish, and rejuvenate your scalp for healthier hair growth.',
    price: 'From 35K',
    featured: false,
  },
  {
    icon: Baby,
    title: 'Kids Haircuts',
    desc: 'Patient, gentle service for the next generation of fresh cuts.',
    price: 'From 25K',
    featured: false,
  },
]

export function Services() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean)
    gsap.from(cards, {
      opacity: 0,
      y: 30,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#services', start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            The Signature Menu
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Premium Services
            </SplitReveal>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
            Every service is crafted with precision, care, and an eye for detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[i] = el }}
                className="group relative rounded-lg overflow-hidden transition-all duration-500 border"
                style={{
                  backgroundColor: service.featured ? 'rgba(212, 168, 83, 0.08)' : '#1A1A1A',
                  borderColor: service.featured ? 'rgba(212, 168, 83, 0.3)' : '#2A2A2A',
                }}
              >
                {service.featured && (
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5"
                    style={{ background: 'linear-gradient(90deg, transparent, #D4A853, transparent)' }}
                  />
                )}

                <div className="p-6 sm:p-8">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: service.featured ? 'rgba(212, 168, 83, 0.15)' : 'rgba(255,255,255,0.05)',
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: service.featured ? '#D4A853' : '#A09888' }}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="font-heading text-lg font-semibold mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
                  >
                    {service.desc}
                  </p>

                  {/* Price */}
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
                  >
                    {service.price}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
