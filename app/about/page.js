import Link from 'next/link'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'

export const metadata = {
  title: 'About',
  description:
    'Emchajo was built on the belief that accountancy should be more than just compliance. Learn about our history and approach.',
}

const timeline = [
  { year: '2006', label: 'Founded as Cotswold Accounting' },
  { year: '2019', label: 'Rebranded as Emchajo, reflecting a broader advisory-led approach' },
  { year: 'Today', label: 'Working with businesses across the UK, from Stroud and the Cotswolds' },
]

const involvements = [
  {
    org: 'FX Live',
    role: 'Co-owner',
  },
  {
    org: 'Greenshop',
    role: 'Finance lead, marketing and business consultant',
  },
]

export default function AboutPage() {
  return (
    <>
      <Nav />

      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <p className="label mb-6">About</p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
              <div className="md:col-span-7">
                <h1 className="display-xl">More than just compliance</h1>
              </div>
              <div className="md:col-span-5">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Emchajo was built on the belief that accountancy should be more than just compliance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About Emchajo */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-4">
                <p className="label mb-4">Our History</p>
                <h2 className="display-md">About Emchajo</h2>
              </div>
              <div className="md:col-span-8">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed mb-6"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Originally established in 2006 as Cotswold Accounting, the business evolved over time
                  before becoming Emchajo in 2019 — reflecting a broader, more advisory-led approach to
                  supporting clients.
                </p>
                <p
                  className="text-base text-stone leading-relaxed mb-10"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Today, Emchajo works with businesses across the UK, providing tailored accountancy,
                  financial insight, and hands-on support.
                </p>

                {/* Timeline */}
                <div className="space-y-0 border-l border-rule">
                  {timeline.map((item, i) => (
                    <div key={i} className="flex gap-8 pl-8 pb-8 relative">
                      <span
                        className="absolute -left-px top-0 w-2 h-2 rounded-full bg-ink -translate-x-1/2"
                        style={{ top: '0.35rem' }}
                      />
                      <span
                        className="flex-shrink-0 text-sm font-bold text-ink w-14"
                        style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 700 }}
                      >
                        {item.year}
                      </span>
                      <span
                        className="text-sm text-stone leading-relaxed"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* James Partridge */}
        <section className="section-pad border-b border-rule bg-[#FAFAF9]">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-4">
                <p className="label mb-4">Leadership</p>
                <h2 className="display-md">James Partridge</h2>
              </div>
              <div className="md:col-span-8">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed mb-6"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Emchajo is led by James Partridge, who brings a combination of practice training
                  and real-world commercial experience.
                </p>
                <p
                  className="text-base text-stone leading-relaxed mb-6"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  After training in accountancy practice, James moved into industry, becoming Finance
                  Lead at one of the largest John Deere dealerships in the UK. He later went on to
                  become Finance Director at a global leader in winter special effects for film,
                  television, and events.
                </p>
                <p
                  className="text-base text-stone leading-relaxed mb-10"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  These roles provided valuable insight into how businesses operate beyond the
                  numbers — from growth and operational challenges to strategic decision-making.
                </p>

                {/* Practical approach */}
                <div className="border-t border-rule pt-10">
                  <p className="label mb-6">Current Business Involvement</p>
                  <p
                    className="text-sm text-stone leading-relaxed mb-8"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Alongside running Emchajo, James is actively involved in other businesses —
                    meaning the advice provided is grounded in current, real-world experience, not
                    just theory.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule">
                    {involvements.map((inv, i) => (
                      <div key={i} className="bg-[#FAFAF9] p-8">
                        <p
                          className="text-base font-bold uppercase mb-2"
                          style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 800, letterSpacing: '0.04em' }}
                        >
                          {inv.org}
                        </p>
                        <p
                          className="text-sm text-stone"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {inv.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              <div className="md:col-span-4">
                <p className="label mb-4">Our Approach</p>
                <h2 className="display-md">How we work</h2>
              </div>
              <div className="md:col-span-8">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  We take a hands-on, relationship-led approach.
                </p>
                <p
                  className="text-base text-stone leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Some clients simply need a reliable and efficient compliance service. Others want
                  ongoing support, strategic input, and a more involved partnership. Our role is to
                  adapt to what you need — providing the right level of support as your business
                  grows and evolves.
                </p>
                <p
                  className="text-base text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Our clients value having someone who understands their business, not just their
                  accounts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Local roots */}
        <section className="section-pad bg-ink text-white">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-5">
                <p className="label text-[#888] mb-6">Where We're Based</p>
                <h2 className="display-lg text-white">Local roots, national reach</h2>
              </div>
              <div className="md:col-span-7 md:pt-2">
                <p
                  className="text-base md:text-lg text-[#B0B0AD] leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  While we work with clients across the UK, we're proud to be based in Stroud and
                  the Cotswolds, supporting local businesses alongside a wider client base.
                </p>
                <p
                  className="text-base text-[#B0B0AD] leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  We aim to build long-term relationships with our clients, providing clear advice,
                  practical support, and a service that feels personal rather than process-driven.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-pad">
          <div className="container-site flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="display-md mb-3">Want to know more?</h2>
              <p
                className="text-base text-stone max-w-lg leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Get in touch and we'll be happy to have a conversation.
              </p>
            </div>
            <Link href="/contact" className="btn-primary flex-shrink-0">
              Get in Touch
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
