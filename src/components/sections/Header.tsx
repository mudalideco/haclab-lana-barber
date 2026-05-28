'use client'

import { useState, useEffect } from 'react'
import { Scissors, Menu, X } from 'lucide-react'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Scissors className="w-5 h-5 text-primary transition-transform group-hover:rotate-45 duration-300" />
            <span
              className="font-heading text-xl sm:text-2xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              LANA<span className="text-primary"> BARBER</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground-muted hover:text-primary transition-colors duration-300 tracking-wide uppercase"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/256706178804"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton>
                <button
                  className="bg-primary text-background px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-lg"
                  style={{
                    boxShadow: '0 4px 15px rgba(212, 168, 83, 0.25)',
                    fontFamily: 'var(--font-body)',
                    backgroundColor: '#D4A853',
                    color: '#0A0A0A',
                  }}
                >
                  Book Now
                </button>
              </MagneticButton>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden transition-all duration-400 overflow-hidden border-b border-border',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
        style={{ backgroundColor: '#0A0A0A' }}
      >
        <div className="px-4 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-sm text-foreground-muted hover:text-primary transition-colors py-2 uppercase tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/256706178804"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4"
          >
            <button
              className="w-full bg-primary text-background py-3 rounded-full text-sm font-semibold tracking-wide"
              style={{ backgroundColor: '#D4A853', color: '#0A0A0A' }}
            >
              Book via WhatsApp
            </button>
          </a>
        </div>
      </div>
    </header>
  )
}
