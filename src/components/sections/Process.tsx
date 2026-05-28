'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { DoorOpen, MessageCircle, Scissors, Sunset } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    icon: DoorOpen,
    num: '01',
    title: 'Walk In',
    desc: 'Welcome to the culture house. Feel the vibe the moment you step through the door.',
  },
  {
    icon: MessageCircle,
    num: '02',
    title: 'Consult',
    desc: 'Tell us your vision. We listen, advise, and plan the perfect style for you.',
  },
  {
    icon: Scissors,
    num: '03',
    title: 'Create',
    desc: 'Precision work begins. Every snip, fade, and line is executed with care.',
  },
  {
    icon: Sunset,
    num: '04',
    title: 'Finish',
    desc: 'Hot towel, style product, and a final reveal. Walk out looking fresh.',
  },
]

export function Process() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.step-card'), {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundColor: '#0F0F0F' }} />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            How It Works
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Your Visit, Step by Step
            </SplitReveal>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="step-card relative text-center p-6 sm:p-8 rounded-lg border"
              style={{
                backgroundColor: '#1A1A1A',
                borderColor: '#2A2A2A',
              }}
            >
              {/* Step Number */}
              <span
                className="absolute top-3 right-4 text-4xl font-bold opacity-10"
                style={{ color: '#D4A853', fontFamily: 'var(--font-heading)' }}
              >
                {step.num}
              </span>

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ backgroundColor: 'rgba(212, 168, 83, 0.12)' }}
              >
                <step.icon className="w-6 h-6" style={{ color: '#D4A853' }} />
              </div>

              {/* Title */}
              <h3
                className="font-heading text-lg font-semibold mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed"
                style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
