'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 500, suffix: '+', label: 'Celebrity Clients' },
  { value: 7, suffix: '+', label: 'Years Experience' },
  { value: 10000, suffix: '+', label: 'Cuts Delivered' },
  { value: 4.7, suffix: '★', label: 'Rating', prefix: true },
]

function AnimatedCounter({ target, suffix = '', prefix = false }: { target: number; suffix?: string; prefix?: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

      const duration = 2000
      const startTime = Date.now()

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = Math.floor(eased * target)
            setCount(current)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(target)
            }
          }
          animate()
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  const display = target >= 10000
    ? `${Math.floor(count / 1000)}K`
    : target % 1 !== 0
      ? count.toFixed(1)
      : count

  return (
    <span ref={ref}>
      {prefix && <>{display}</>}
      {!prefix && <>{display}{suffix}</>}
      {prefix && <>{suffix}</>}
    </span>
  )
}

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    gsap.from(ref.current.querySelectorAll('.stat-item'), {
      opacity: 0,
      y: 20,
      stagger: 0.12,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true }
    })
  }, [])

  return (
    <section ref={ref} className="py-16 sm:py-20 border-y border-border" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-item text-center">
              <span
                className="block text-3xl sm:text-4xl md:text-5xl font-bold mb-2"
                style={{
                  color: '#D4A853',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix || false} />
              </span>
              <span
                className="text-sm uppercase tracking-wider"
                style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
