import Nav from '../../components/Nav'
import Footer from '../../components/Footer'

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Emchajo. Based in Stroud, working with businesses across the UK.',
}

const contactDetails = [
  { label: 'Email', value: 'hello@emchajo.com', href: 'mailto:hello@emchajo.com' },
  { label: 'Phone', value: '07740 628483', href: 'tel:07740628483' },
  { label: 'Based in', value: 'Stroud, working nationwide', href: null },
]

export default function ContactPage() {
  return (
    <>
      <Nav />

      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <p className="label mb-6">Contact</p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
              <div className="md:col-span-7">
                <h1 className="display-xl">Let's start with a conversation</h1>
              </div>
              <div className="md:col-span-5">
                <p
                  className="text-base md:text-lg text-stone leading-relaxed"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Every business is different, so we'll begin by understanding what you need and
                  how we can support you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact split */}
        <section className="section-pad border-b border-rule">
          <div className="container-site">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
              {/* Contact details */}
              <div className="md:col-span-5">
                <p className="label mb-8">Contact Details</p>
                <p
                  className="text-base text-stone leading-relaxed mb-10"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  If you're looking for a more proactive, hands-on approach to accountancy, we'd be
                  happy to help. Whether you're starting out, growing quickly, or looking for more
                  strategic support, feel free to get in touch.
                </p>

                <div className="space-y-0 divide-y divide-rule border-t border-rule">
                  {contactDetails.map((detail) => (
                    <div key={detail.label} className="py-6 flex items-start gap-8">
                      <span
                        className="text-xs font-semibold text-stone w-16 flex-shrink-0 pt-0.5 uppercase"
                        style={{ fontFamily: 'Barlow, sans-serif', letterSpacing: '0.12em' }}
                      >
                        {detail.label}
                      </span>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="text-base text-ink font-medium hover:text-stone transition-colors"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span
                          className="text-base text-ink"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {detail.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Enquiry form */}
              <div className="md:col-span-7">
                <p className="label mb-8">Send an Enquiry</p>
                <form
                  action="mailto:hello@emchajo.com"
                  method="post"
                  encType="text/plain"
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="label mb-2 block"
                      >
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full border border-rule px-4 py-3 text-sm text-ink placeholder:text-[#BBBBBB] focus:outline-none focus:border-ink transition-colors"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="label mb-2 block"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="w-full border border-rule px-4 py-3 text-sm text-ink placeholder:text-[#BBBBBB] focus:outline-none focus:border-ink transition-colors"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="business"
                      className="label mb-2 block"
                    >
                      Business Name
                    </label>
                    <input
                      id="business"
                      name="business"
                      type="text"
                      className="w-full border border-rule px-4 py-3 text-sm text-ink placeholder:text-[#BBBBBB] focus:outline-none focus:border-ink transition-colors"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="Optional"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="label mb-2 block"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full border border-rule px-4 py-3 text-sm text-ink placeholder:text-[#BBBBBB] focus:outline-none focus:border-ink transition-colors resize-none"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      placeholder="Tell us about your business and what you're looking for..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send Enquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Closing strip */}
        <section className="section-pad-sm bg-ink text-white">
          <div className="container-site">
            <p
              className="text-center text-sm text-[#888] tracking-widest uppercase"
              style={{ fontFamily: 'Barlow, sans-serif', fontWeight: 600, letterSpacing: '0.18em' }}
            >
              Clarity.&nbsp;&nbsp;Insight.&nbsp;&nbsp;Support.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
