import Link from 'next/link'
import Nav from '../../components/Nav'
import Footer from '../../components/Footer'

export const metadata = {
  title: 'Services',
  description:
    'Tailored accountancy and advisory services — from compliance to Virtual FD support — for businesses at every stage.',
}

const services = [
  {
    id: '01',
    title: 'Accounts & Compliance',
    intro:
      'We ensure your business meets all statutory requirements, while keeping everything clear and under control.',
    items: [
      'Year-end accounts',
      'Corporation tax returns',
      'Self-assessment',
      'Companies House filings',
      'Ongoing compliance support',
    ],
  },
  {
    id: '02',
    title: 'Bookkeeping & Xero Support',
    intro:
      'Accurate, real-time financial information is essential for making informed decisions.',
    items: [
      'Day-to-day bookkeeping',
      'Xero setup, optimisation and support',
      'VAT returns',
      'Financial record management',
    ],
  },
  {
    id: '03',
    title: 'Payroll Services',
    intro:
      'Reliable and efficient payroll, handled properly so you do not have to think about it.',
    items: [
      'Payroll processing',
      'RTI submissions',
      'Pension auto-enrolment',
      'Payslips and reporting',
      'Ongoing support for employers',
    ],
  },
  {
    id: '04',
    title: 'Tax Planning & Advice',
    intro: 'We help you stay tax efficient with practical, forward-thinking advice.',
    items: [
      'Personal and corporate tax planning',
      'Dividend and remuneration strategies',
      'Capital allowances',
      'Ongoing tax support',
    ],
  },
  {
    id: '05',
    title: 'Business Consultancy',
    intro: 'Advice grounded in real business experience — not just theory.',
    items: [
      'Business structure and setup',
      'Growth and scaling support',
      'Profit improvement',
      'Cost management',
      'New ventures and expansion',
    ],
  },
  {
    id: '06',
    title: 'Virtual Finance Director',
    intro:
      'Strategic financial support for businesses that need more than compliance.',
    items: [
      'Regular financial reviews',
      'Cash flow management',
      'Forecasting and budgeting',
      'Strategic input and decision support',
    ],
  },
  {
    id: '07',
    title: 'Business Advice & Planning',
    intro: 'A hands-on approach to supporting your business as it evolves.',
    items: [
      'Financial planning',
      'Scenario modelling',
      'Strategic decision-making',
      'Ongoing support and guidance',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Nav />

      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <p className="label mb-6">Services</p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
              <div className="md:col-span-7">
                <h1 className="display-xl">What we offer</h1>
              </div>
              <div className="md:col-span-5">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  At Emchajo, we provide tailored accountancy and advisory services to businesses
                  at every stage — from early startups to established, multi-million pound
                  companies.
                </p>
                <p
                  className="mt-4 text-base text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Our focus is simple: clear financial insight, proactive advice, and a
                  relationship you can rely on.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-rule">
              {services.map((service) => (
                <div key={service.id} className="bg-white p-10 md:p-14">
                  <span
                    className="block text-xs font-semibold text-rule mb-5"
                    style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '0.1em' }}
                  >
                    {service.id}
                  </span>
                  <h2
                    className="text-xl font-bold uppercase mb-4 leading-tight"
                    style={{
                      fontFamily: 'Barlow, sans-serif',
                      fontWeight: 800,
                      letterSpacing: '0.03em',
                    }}
                  >
                    {service.title}
                  </h2>
                  <p
                    className="text-sm text-stone leading-relaxed mb-6"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {service.intro}
                  </p>
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-stone"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        <span className="mt-1 w-4 h-px bg-rule flex-shrink-0 inline-block" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="section-pad bg-ink text-white border-b border-[#1f1f1f]">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-5">
                <p className="label text-[#888] mb-6">How We Work</p>
                <h2 className="display-lg text-white">Every client is different</h2>
              </div>
              <div className="md:col-span-7 md:pt-2">
                <p
                  className="text-base md:text-lg text-[#B0B0AD] leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  We do not believe in a one-size-fits-all service.
                </p>
                <p
                  className="text-base text-[#B0B0AD] leading-relaxed mb-5"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Every client relationship is different, and we tailor our support accordingly.
                  Some clients need a reliable compliance partner. Others want a more involved,
                  advisory-led relationship. Most fall somewhere in between — and we adapt as your
                  business grows.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-pad">
          <div className="container-site flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="display-md mb-3">Ready to talk?</h2>
              <p
                className="text-base text-stone max-w-lg leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Get in touch and we'll start by understanding what your business needs.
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
