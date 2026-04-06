import Link from 'next/link'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'

export const metadata = {
  title: 'Who We Work With',
  description:
    'From startups to established multi-million pound companies, Emchajo works with businesses at every stage across the UK.',
}

const clientTypes = [
  {
    id: '01',
    title: 'Startups & New Ventures',
    body: 'Getting things set up properly from the start makes a huge difference. We help new businesses with structure, setup, and ongoing support — giving you clarity and confidence as you grow.',
  },
  {
    id: '02',
    title: 'Growing Businesses',
    body: 'As your business expands, your financial requirements become more complex. We provide the support, insight, and advice needed to help you scale sustainably and make informed decisions.',
  },
  {
    id: '03',
    title: 'Established Companies',
    body: 'For more established businesses, we offer a reliable, proactive service alongside more strategic input where needed — from compliance through to Virtual FD support and ongoing financial planning.',
  },
  {
    id: '04',
    title: 'Owner-Managed Businesses',
    body: "We work closely with business owners who want a clearer understanding of their numbers and a more involved relationship with their accountant.",
  },
  {
    id: '05',
    title: 'Local Businesses',
    body: "Based in Stroud, we're proud to support businesses across the Cotswolds and surrounding areas, alongside our wider UK client base.",
  },
]

export default function WhoWeWorkWithPage() {
  return (
    <>
      <Nav />

      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <p className="label mb-6">Who We Work With</p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
              <div className="md:col-span-7">
                <h1 className="display-xl">Businesses at every stage</h1>
              </div>
              <div className="md:col-span-5">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  At Emchajo, we work with a wide range of businesses across the UK — from
                  individuals just starting out to established companies with complex requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Client types */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="space-y-0 divide-y divide-rule">
              {clientTypes.map((client, i) => (
                <div
                  key={client.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 py-12 md:py-16"
                >
                  <div className="md:col-span-1">
                    <span
                      className="text-xs font-semibold text-rule"
                      style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '0.1em' }}
                    >
                      {client.id}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h2
                      className="text-xl md:text-2xl font-bold uppercase leading-tight"
                      style={{
                        fontFamily: 'Barlow, sans-serif',
                        fontWeight: 800,
                        letterSpacing: '0.03em',
                      }}
                    >
                      {client.title}
                    </h2>
                  </div>
                  <div className="md:col-span-7">
                    <p
                      className="text-base text-stone leading-relaxed"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {client.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flexible approach */}
        <section className="section-pad border-b border-rule bg-[#FAFAF9]">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
              <div className="md:col-span-5">
                <p className="label mb-4">Our Approach</p>
                <h2 className="display-md">Flexible by design</h2>
              </div>
              <div className="md:col-span-7 md:pt-2">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Some clients need a straightforward, efficient service. Others want a more
                  involved, advisory-led relationship.
                </p>
                <p
                  className="text-base text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Most fall somewhere in between — and we adapt to suit you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-pad">
          <div className="container-site text-center">
            <p className="label mx-auto mb-6">Get Started</p>
            <h2 className="display-lg max-w-2xl mx-auto mb-8">Not sure where you fit?</h2>
            <p
              className="text-base md:text-lg text-stone max-w-xl mx-auto mb-10 leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Get in touch and we'll talk through what kind of support makes sense for your
              business.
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
