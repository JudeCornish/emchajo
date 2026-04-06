import Link from 'next/link'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

const whyPoints = [
  {
    title: 'A More Personal, Hands-On Approach',
    body: "We take the time to understand how your business actually works. You won't be passed around a team — you'll deal with someone who knows you and your business properly.",
  },
  {
    title: 'Real-World Business Experience',
    body: "Alongside running Emchajo, we're actively involved in other businesses. That means the advice you get is based on real experience, not just theory.",
  },
  {
    title: 'Tailored Support',
    body: 'Some clients just want things handled efficiently. Others want regular input and strategic support. Most sit somewhere in the middle — and we adapt accordingly.',
  },
  {
    title: 'Clear, Practical Advice',
    body: 'We focus on what actually matters — helping you understand the numbers and what to do with them.',
  },
  {
    title: 'Supporting Businesses at Every Stage',
    body: 'From startups to established multi-million pound businesses, we support clients at all stages and grow with them over time.',
  },
]

const servicesSummary = [
  'Accounts & Compliance',
  'Bookkeeping & Xero Support',
  'Payroll Services',
  'Tax Planning & Advice',
  'Business Consultancy',
  'Virtual Finance Director',
  'Business Advice & Planning',
]

const clientTypes = [
  'Startups and new businesses',
  'Growing companies',
  'Established businesses',
  'Owner-managed businesses',
]

export default function HomePage() {
  return (
    <>
      <Nav />

      <main className="pt-16 md:pt-20">
        {/* Hero */}
        <section className="bg-ink text-white section-pad">
          <div className="container-site">
            <p className="label text-[#888] mb-8">Emchajo — Accountancy & Business Support</p>
            <h1 className="display-xl text-white max-w-4xl">
              Accountancy and business support that goes beyond the numbers
            </h1>
            <p
              className="mt-8 text-lg md:text-xl text-[#B0B0AD] max-w-2xl leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Practical advice, clear financial insight, and ongoing support tailored to your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/contact"
                style={{
                  display: 'inline-block',
                  fontFamily: 'Barlow, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#0A0A0A',
                  background: '#ffffff',
                  padding: '1rem 2.5rem',
                  border: '1px solid #ffffff',
                  transition: 'background 0.2s ease, color 0.2s ease',
                  textDecoration: 'none',
                }}
              >
                Get in Touch
              </Link>
              <Link
                href="/services"
                style={{
                  display: 'inline-block',
                  fontFamily: 'Barlow, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  background: 'transparent',
                  padding: '1rem 2.5rem',
                  border: '1px solid rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                }}
              >
                Our Services
              </Link>
            </div>
          </div>
        </section>

        {/* Tagline strip */}
        <section className="border-b border-rule">
          <div className="container-site py-8">
            <p
              className="text-stone text-sm tracking-widest uppercase"
              style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 600, letterSpacing: '0.18em' }}
            >
              Clarity.&nbsp;&nbsp;Insight.&nbsp;&nbsp;Support.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
              <div className="md:col-span-4">
                <p className="label mb-4">About Us</p>
                <h2 className="display-md">More than just an accountant</h2>
              </div>
              <div className="md:col-span-8 md:pt-2">
                <p
                  className="text-lg leading-relaxed text-stone max-w-2xl"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  At Emchajo, we work with business owners who want more than just compliance.
                  Whether you're starting out, growing quickly, or running an established business,
                  we help you understand your numbers, plan ahead, and make confident decisions.
                </p>
                <Link href="/about" className="btn-outline mt-8 inline-block">
                  Learn More About Us
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why choose Emchajo */}
        <section className="section-pad border-b border-rule bg-[#FAFAF9]">
          <div className="container-site">
            <p className="label mb-4">Why Choose Emchajo</p>
            <h2 className="display-lg max-w-xl mb-16">What sets us apart</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule">
              {whyPoints.map((point, i) => (
                <div key={i} className="bg-[#FAFAF9] p-8 md:p-10">
                  <span
                    className="block text-xs font-semibold text-rule mb-4"
                    style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '0.1em' }}
                  >
                    0{i + 1}
                  </span>
                  <h3
                    className="text-base font-bold uppercase mb-3"
                    style={{
                      fontFamily: 'Barlow, sans-serif',
                      letterSpacing: '0.04em',
                      fontWeight: 700,
                    }}
                  >
                    {point.title}
                  </h3>
                  <p
                    className="text-sm text-stone leading-relaxed"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services summary */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-4">
                <p className="label mb-4">Services</p>
                <h2 className="display-md mb-6">What we offer</h2>
                <p
                  className="text-sm text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  We do not believe in a one-size-fits-all service. Every client relationship is
                  different, and we tailor our support accordingly.
                </p>
                <Link href="/services" className="btn-primary mt-8 inline-block">
                  View All Services
                </Link>
              </div>
              <div className="md:col-span-8">
                <ul className="divide-y divide-rule">
                  {servicesSummary.map((service, i) => (
                    <li key={i} className="py-5 flex items-center gap-6">
                      <span
                        className="text-xs text-rule font-semibold w-6 flex-shrink-0"
                        style={{ fontFamily: 'Barlow, sans-serif' }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="text-base font-semibold uppercase tracking-wide"
                        style={{
                          fontFamily: 'Barlow, sans-serif',
                          fontWeight: 700,
                          letterSpacing: '0.05em',
                        }}
                      >
                        {service}
                      </span>
                      <span className="ml-auto text-stone text-xs">→</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Who we work with */}
        <section className="section-pad border-b border-rule bg-[#FAFAF9]">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
              <div className="md:col-span-5">
                <p className="label mb-4">Who We Work With</p>
                <h2 className="display-md mb-6">Supporting businesses at every stage</h2>
                <p
                  className="text-sm text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  We work with a wide range of clients across the UK. We're also proud to support
                  businesses locally in Stroud and the Cotswolds, alongside our wider client base.
                </p>
                <Link href="/who-we-work-with" className="btn-outline mt-8 inline-block">
                  Find Out More
                </Link>
              </div>
              <div className="md:col-span-7 md:pt-2">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule">
                  {clientTypes.map((type, i) => (
                    <li key={i} className="bg-[#FAFAF9] p-8">
                      <span className="block text-xs text-rule font-semibold mb-3" style={{ fontFamily: 'Barlow, sans-serif' }}>
                        0{i + 1}
                      </span>
                      <span
                        className="text-sm font-bold uppercase"
                        style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '0.06em' }}
                      >
                        {type}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-pad">
          <div className="container-site text-center">
            <p className="label mx-auto mb-6">Get Started</p>
            <h2 className="display-lg max-w-2xl mx-auto mb-8">
              Let's start with a conversation
            </h2>
            <p
              className="text-base md:text-lg text-stone max-w-xl mx-auto mb-10 leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Every business is different, so we'll begin by understanding what you need and how
              we can support you.
            </p>
            <Link href="/contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
