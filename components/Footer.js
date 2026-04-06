import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/who-we-work-with', label: 'Who We Work With' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/">
              <span
                style={{
                  fontFamily: 'Barlow, sans-serif',
                  fontWeight: 900,
                  fontSize: '1.35rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#0A0A0A',
                }}
              >
                EMCHAJO
              </span>
            </Link>
            <p className="mt-4 text-stone text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Clarity. Insight. Support.
            </p>
            <p className="mt-3 text-stone text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Based in Stroud, working nationwide.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label mb-5">Navigation</p>
            <nav className="flex flex-col gap-3">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-stone hover:text-ink transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="label mb-5">Contact</p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:hello@emchajo.com"
                className="text-sm text-stone hover:text-ink transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                hello@emchajo.com
              </a>
              <a
                href="tel:07740628483"
                className="text-sm text-stone hover:text-ink transition-colors"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                07740 628483
              </a>
            </div>
          </div>
        </div>

        <hr className="rule-line mt-12 mb-8" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-stone" style={{ fontFamily: 'Inter, sans-serif' }}>
            &copy; {new Date().getFullYear()} Emchajo. All rights reserved.
          </p>
          <p className="text-xs text-stone" style={{ fontFamily: 'Inter, sans-serif' }}>
            Accountancy &amp; Business Support
          </p>
        </div>
      </div>
    </footer>
  )
}
