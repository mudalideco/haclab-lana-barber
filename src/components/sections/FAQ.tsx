'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'Do I need to book an appointment?',
    a: 'Walk-ins are welcome, but we recommend booking ahead — especially on weekends and evenings. DM or WhatsApp to secure your slot.',
  },
  {
    q: 'How long does a haircut take?',
    a: 'A standard haircut takes about 30-45 minutes. Creative designs and hot towel shaves may take up to an hour.',
  },
  {
    q: 'What styles do you specialize in?',
    a: 'We do it all — classic cuts, modern fades, tapers, creative designs, beard sculpting, and hot towel shaves. If you can picture it, we can cut it.',
  },
  {
    q: 'Do you cut kids\' hair?',
    a: 'Absolutely! We have a dedicated kids\' service with patient, gentle barbers who make the experience fun for little ones.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept cash, mobile money (MoMo, Airtel Money), and bank transfers. Just ask at the counter.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 sm:py-28" style={{ backgroundColor: '#0A0A0A' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span
            className="text-xs uppercase tracking-[0.15em] font-medium"
            style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
          >
            Quick Answers
          </span>
          <h2
            className="font-heading text-[clamp(1.8rem,4vw,3.2rem)] font-bold mt-3 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            <SplitReveal type="chars" stagger={0.025}>
              Frequently Asked
            </SplitReveal>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: '#1A1A1A',
                borderColor: openIndex === i ? 'rgba(212, 168, 83, 0.3)' : '#2A2A2A',
              }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span
                  className="text-sm sm:text-base font-medium pr-4"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 flex-shrink-0 transition-transform duration-300',
                    openIndex === i && 'rotate-180'
                  )}
                  style={{ color: '#D4A853' }}
                />
              </button>
              <div
                className={cn(
                  'overflow-hidden transition-all duration-300',
                  openIndex === i ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                )}
              >
                <p
                  className="px-5 pb-5 text-sm leading-relaxed"
                  style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
