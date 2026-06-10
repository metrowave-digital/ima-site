import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import styles from './Contact.module.css'

export const metadata: Metadata = {
  title: 'Contact | Intercultural Media Alliance',
  description:
    'Contact Intercultural Media Alliance for partnerships, programs, sponsorship, media, arts, film, education, and cultural storytelling opportunities.',
}

const CONTACT_EMAIL = 'team@imanational.org'
const CONTACT_PHONE_LABEL = '+1 (615) 810-3084'
const CONTACT_PHONE_HREF = 'tel:+16158103084'

const inquiryTypes = [
  'General Inquiry',
  'Partnership',
  'Sponsorship',
  'Programs & Education',
  'Media / Press',
  'Volunteer Interest',
  'Events',
  'Other',
]

const contactCards = [
  {
    title: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
  },
  {
    title: 'Phone',
    value: CONTACT_PHONE_LABEL,
    href: CONTACT_PHONE_HREF,
    icon: Phone,
  },
  {
    title: 'Location',
    value: 'Nashville, TN | Charlotte, NC',
    href: '/about',
    icon: MapPin,
  },
]

type ContactPageProps = {
  searchParams?: Promise<{
    status?: string
  }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams
  const status = params?.status

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="contact-title">
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>

          <div className={styles.heroCopy}>
            <p className={styles.pageKicker}>Contact IMA</p>

            <h1 id="contact-title" className={styles.heroTitle}>
              Let’s build something meaningful together.
            </h1>

            <p className={styles.heroLead}>
              Reach out to Intercultural Media Alliance for partnerships,
              sponsorships, programs, media opportunities, education, events,
              and community-centered creative work.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href={`mailto:${CONTACT_EMAIL}`}>
                Email Us
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a className={styles.secondaryButton} href="#contact-form">
                Send a Message
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.quickContact} aria-labelledby="quick-contact-title">
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionTag}>Ways to Connect</p>
            <h2 id="quick-contact-title" className={styles.sectionTitle}>
              Start with the right point of contact.
            </h2>
          </div>

          <div className={styles.contactGrid}>
            {contactCards.map((card) => {
              const Icon = card.icon

              return (
                <a href={card.href} className={styles.contactCard} key={card.title}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <Icon size={22} />
                  </span>

                  <span className={styles.contactLabel}>{card.title}</span>
                  <strong>{card.value}</strong>

                  <span className={styles.cardAction}>
                    Connect
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="contact-form"
        className={styles.contactSection}
        aria-labelledby="form-title"
      >
        <div className={styles.contactInner}>
          <aside className={styles.sidePanel}>
            <p className={styles.sectionTag}>Message IMA</p>

            <h2 id="form-title">Tell us how we can support the work.</h2>

            <p>
              Use the form for program questions, partnership conversations,
              sponsorship opportunities, media inquiries, volunteer interest, or
              general contact.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <strong>Response Window</strong>
                  <span>Most messages are reviewed during normal business days.</span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <HeartHandshake size={18} aria-hidden="true" />
                <div>
                  <strong>Partnerships</strong>
                  <span>
                    Include your organization, project timeline, and partnership
                    goals when possible.
                  </span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Building2 size={18} aria-hidden="true" />
                <div>
                  <strong>Programs</strong>
                  <span>
                    Share the community, audience, or program area connected to
                    your request.
                  </span>
                </div>
              </div>
            </div>
          </aside>

          <div className={styles.formPanel}>
            <form className={styles.form} action="/api/contact" method="post">
              {status === 'sent' ? (
                <div className={styles.formSuccess} role="status">
                  Your message has been sent. Thank you for reaching out to IMA.
                </div>
              ) : null}

              {status === 'invalid' ? (
                <div className={styles.formError} role="alert">
                  Please check the form and make sure all required fields are
                  filled out correctly.
                </div>
              ) : null}

              {status === 'server-error' ? (
                <div className={styles.formError} role="alert">
                  Something went wrong while sending your message. Please email
                  us directly at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
                </div>
              ) : null}

              <input type="hidden" name="source" value="ima-contact-page" />

              <div className={styles.hiddenField} aria-hidden="true">
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>First Name</span>
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    required
                    placeholder="First name"
                  />
                </label>

                <label className={styles.field}>
                  <span>Last Name</span>
                  <input
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    required
                    placeholder="Last name"
                  />
                </label>
              </div>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="name@example.com"
                  />
                </label>

                <label className={styles.field}>
                  <span>Phone</span>
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Optional"
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>Organization</span>
                <input
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  placeholder="Optional"
                />
              </label>

              <label className={styles.field}>
                <span>Inquiry Type</span>
                <select name="inquiryType" required defaultValue="">
                  <option value="" disabled>
                    Select an inquiry type
                  </option>

                  {inquiryTypes.map((type) => (
                    <option value={type} key={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className={styles.field}>
                <span>Message</span>
                <textarea
                  name="message"
                  required
                  rows={7}
                  placeholder="Tell us about your request, project, program, or partnership idea."
                />
              </label>

              <button className={styles.submitButton} type="submit">
                Send Message
                <Send size={16} aria-hidden="true" />
              </button>

              <p className={styles.formNote}>
                This secure form sends your message directly to the IMA team.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="contact-cta-title">
        <div className={styles.sectionInner}>
          <div className={styles.ctaBox}>
            <div>
              <p className={styles.sectionTag}>Community First</p>
              <h2 id="contact-cta-title">
                Media, arts, film, education, and storytelling belong to the
                people.
              </h2>
              <p>
                IMA works with partners who believe in equity, cultural
                stewardship, creative excellence, and authentic representation.
              </p>
            </div>

            <a href="/about" className={styles.ctaButton}>
              Learn About IMA
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}