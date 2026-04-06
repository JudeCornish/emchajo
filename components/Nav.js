'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/who-we-work-with', label: 'Who We Work With' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E5E3]">
      <div className="container-site">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span
              style={{
                fontFamily: 'Barlow, sans-serif',
                fontWeight: 900,
                fontSize: '1.35rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#0A0A0A',
                textDecoration: 'none',
              }}
            >
              EMCHAJO
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link ${pathname === href ? 'active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact" className="hidden md:block btn-primary py-3 px-6 text-xs">
            Get in Touch
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-ink transition-transform duration-200 ${open ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`block w-6 h-px bg-ink transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-px bg-ink transition-transform duration-200 ${open ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-rule bg-white">
          <nav className="container-site py-6 flex flex-col gap-5">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link text-base ${pathname === href ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-2 text-center" onClick={() => setOpen(false)}>
              Get in Touch
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
