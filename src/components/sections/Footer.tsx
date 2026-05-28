'use client'

import { Scissors, MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#050505', borderTop: '1px solid #1A1A1A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Scissors className="w-5 h-5" style={{ color: '#D4A853' }} />
              <span
                className="font-heading text-xl font-bold"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LANA<span style={{ color: '#D4A853' }}> BARBER</span>
              </span>
            </a>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
            >
              Premium grooming and barber services at Three Sisters Building, Ntinda, Kampala.
              Not just cutting hair — shaping culture.
            </p>
            {/* Social */}
            <a
              href="https://www.facebook.com/lanabarber256"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm hover:underline transition-colors"
              style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#A09888' }}
            >
              <ExternalLink className="w-4 h-4" />
              Follow on Facebook
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs uppercase tracking-wider font-semibold mb-4"
              style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#A09888' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs uppercase tracking-wider font-semibold mb-4"
              style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#D4A853' }} />
                <span className="text-sm" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
                  Three Sisters Building, Ntinda, Kampala
                </span>
              </li>
              <li>
                <a href="tel:+256706178804" className="flex items-center gap-2 text-sm hover:underline" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#A09888' }}>
                  <Phone className="w-4 h-4 flex-shrink-0" style={{ color: '#D4A853' }} />
                  +256 706 178 804
                </a>
              </li>
              <li>
                <a href="mailto:lanabarberug@gmail.com" className="flex items-center gap-2 text-sm hover:underline" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#A09888' }}>
                  <Mail className="w-4 h-4 flex-shrink-0" style={{ color: '#D4A853' }} />
                  lanabarberug@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="text-xs uppercase tracking-wider font-semibold mb-4"
              style={{ color: '#D4A853', fontFamily: 'var(--font-body)' }}
            >
              Hours
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#D4A853' }} />
                <div className="text-sm" style={{ color: '#A09888', fontFamily: 'var(--font-body)' }}>
                  <p>Mon — Sat: 9AM — 8PM</p>
                  <p>Sun: 11AM — 5PM</p>
                </div>
              </li>
            </ul>
            <a
              href="https://wa.me/256706178804"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block"
            >
              <button
                className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300"
                style={{
                  backgroundColor: '#D4A853',
                  color: '#0A0A0A',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Book via WhatsApp
              </button>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px" style={{ backgroundColor: '#1A1A1A' }} />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: '#5A5A5A', fontFamily: 'var(--font-body)' }}>
          <p>© {year} Lana Barber. All rights reserved.</p>
          <p>
            Powered by{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium transition-colors"
              style={{ color: '#A09888' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#A09888' }}
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
