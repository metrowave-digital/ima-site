import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import styles from './Leadership.module.css'

export const revalidate = 300

const CMS_URL = (
  process.env.NEXT_PUBLIC_IMA_CMS_URL ??
  process.env.NEXT_PUBLIC_CMS_URL ??
  'https://cms.imanational.org'
).replace(/\/$/, '')

export const metadata: Metadata = {
  title: 'Leadership | Intercultural Media Alliance',
  description:
    'Meet the leadership of the Intercultural Media Alliance, a team guiding multicultural storytelling, media access, education, arts, film, and cultural stewardship.',
}

interface MediaAsset {
  id: string | number
  alt?: string | null
  caption?: string | null
  url?: string | null
  thumbnailURL?: string | null
  filename?: string | null
  mimeType?: string | null
  width?: number | null
  height?: number | null
}

interface SocialLink {
  id?: string | null
  platform?: string | null
  label?: string | null
  url?: string | null
}

interface TeamMember {
  id: string | number
  fullName: string
  slug?: string | null
  isActive?: boolean | null
  displayOrder?: number | null
  showOnLeadershipSection?: boolean | null
  profileType?: string | null
  roleTitle?: string | null
  department?: string | null
  headshot?: MediaAsset | null
  location?: string | null
  shortBio?: string | null
  longBio?: string | null
  email?: string | null
  phone?: string | null
  socialLinks?: SocialLink[] | null
  createdAt?: string | null
  updatedAt?: string | null
}

interface TeamMembersResponse {
  docs?: TeamMember[]
}

interface Principle {
  title: string
  body: string
  icon: LucideIcon
}

const sectionLinks = [
  {
    label: 'Our Story',
    href: '/about#our-story',
  },
  {
    label: 'Mission & Vision',
    href: '/about#mission-vision',
  },
  {
    label: 'Values',
    href: '/about#values',
  },
  {
    label: 'Leadership',
    href: '/about/leadership',
  },
]

const principles: Principle[] = [
  {
    title: 'Stewardship',
    body: 'We protect stories, histories, and creative futures with care, accountability, and cultural responsibility.',
    icon: ShieldCheck,
  },
  {
    title: 'Representation',
    body: 'We build platforms where multicultural voices are seen, heard, developed, and valued.',
    icon: UsersRound,
  },
  {
    title: 'Creative Vision',
    body: 'We lead with imagination, professional excellence, and a commitment to opening new pathways.',
    icon: Sparkles,
  },
]

async function getLeadershipMembers(): Promise<TeamMember[]> {
  try {
    const url = new URL('/api/team-members', CMS_URL)

    url.searchParams.set('where[isActive][equals]', 'true')
    url.searchParams.set('where[showOnLeadershipSection][equals]', 'true')
    url.searchParams.set('sort', 'displayOrder')
    url.searchParams.set('depth', '2')
    url.searchParams.set('limit', '100')

    const response = await fetch(url.toString(), {
      next: { revalidate },
    })

    if (!response.ok) {
      console.error('Failed to fetch team members:', response.status)
      return []
    }

    const data = (await response.json()) as TeamMembersResponse

    return (data.docs ?? [])
      .filter((member) => member.isActive !== false)
      .sort((a, b) => {
        const orderA = a.displayOrder ?? 999999
        const orderB = b.displayOrder ?? 999999

        if (orderA !== orderB) return orderA - orderB

        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0

        if (dateA !== dateB) return dateA - dateB

        return String(a.id).localeCompare(String(b.id), undefined, {
          numeric: true,
        })
      })
  } catch (error) {
    console.error('Failed to load leadership members:', error)
    return []
  }
}

function resolveMediaUrl(media?: MediaAsset | null): string | null {
  if (!media?.url) return null

  if (media.url.startsWith('http://') || media.url.startsWith('https://')) {
    return media.url
  }

  return `${CMS_URL}${media.url.startsWith('/') ? '' : '/'}${media.url}`
}

function cleanText(value?: string | null): string {
  if (!value) return ''

  return value
    .replaceAll('â€™', '’')
    .replaceAll('â€œ', '“')
    .replaceAll('â€', '”')
    .replaceAll('â€”', '—')
    .replaceAll('â€“', '–')
    .replaceAll('Â', '')
}

function formatLabel(value?: string | null): string {
  if (!value) return 'Leadership'

  return value
    .split('-')
    .filter(Boolean)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(' ')
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function getProfileSlug(member: TeamMember): string {
  if (member.slug) return member.slug

  return member.fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default async function LeadershipPage() {
  const members = await getLeadershipMembers()

  const departmentCount = new Set(
    members.map((member) => member.department).filter(Boolean),
  ).size

  const boardCount = members.filter(
    (member) => member.profileType === 'board-member',
  ).length

  const stats = [
    {
      value: members.length.toString().padStart(2, '0'),
      label: members.length === 1 ? 'Leader Listed' : 'Leaders Listed',
    },
    {
      value: departmentCount.toString().padStart(2, '0'),
      label: departmentCount === 1 ? 'Department' : 'Departments',
    },
    {
      value: boardCount.toString().padStart(2, '0'),
      label: boardCount === 1 ? 'Board Member' : 'Board Members',
    },
  ]

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="leadership-title">
        <div className={styles.bgTexture} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About</Link>
            <span>/</span>
            <span>Leadership</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.pageKicker}>IMA Leadership</p>

              <h1 id="leadership-title" className={styles.heroTitle}>
                The people guiding our{' '}
                <span className={styles.textAccent}>creative future.</span>
              </h1>

              <p className={styles.heroLead}>
                Meet the leaders helping the Intercultural Media Alliance expand
                access to media, arts, film, education, and cultural
                storytelling for communities too often left outside the frame.
              </p>

              <div className={styles.statsGrid} aria-label="Leadership stats">
                {stats.map((stat) => (
                  <div className={styles.statCard} key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <a className={styles.scrollCue} href="#leadership-roster">
                <span className={styles.scrollIcon}>
                  <ArrowDown size={18} aria-hidden="true" />
                </span>
                View Leadership
              </a>
            </div>

            <aside className={styles.heroCard} aria-label="About page menu">
              <div className={styles.cardHeader}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span className={styles.cardTag}>About IMA</span>
              </div>

              <h2 className={styles.heroCardTitle}>
                Explore the foundation behind the work.
              </h2>

              <p className={styles.heroCardText}>
                Move through the story, mission, values, and leadership that
                shape IMA’s commitment to culture, creativity, and access.
              </p>

              <div className={styles.divider} />

              <div className={styles.sectionMenu}>
                {sectionLinks.map((item) => (
                  <Link
                    href={item.href}
                    className={styles.menuLink}
                    key={item.label}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.principles} aria-labelledby="principles-title">
        <div className={styles.sectionInner}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionTag}>Leadership Standard</p>
            <h2 id="principles-title" className={styles.sectionTitle}>
              Leadership rooted in culture, accountability, and imagination.
            </h2>
          </div>

          <div className={styles.principleGrid}>
            {principles.map((principle, index) => {
              const Icon = principle.icon

              return (
                <article className={styles.principleCard} key={principle.title}>
                  <span className={styles.principleNumber}>
                    {(index + 1).toString().padStart(2, '0')}
                  </span>

                  <div className={styles.principleIcon} aria-hidden="true">
                    <Icon size={22} />
                  </div>

                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="leadership-roster"
        className={styles.leadership}
        aria-labelledby="roster-title"
      >
        <div className={styles.leadershipInner}>
          <div className={styles.leadershipTop}>
            <div>
              <p className={styles.sectionTag}>Leadership Roster</p>
              <h2 id="roster-title" className={styles.sectionTitle}>
                Meet the leaders carrying the mission forward.
              </h2>
            </div>

            <p>
              Leadership profiles are ordered by their display order in Payload
              CMS, from lowest number to highest number.
            </p>
          </div>

          {members.length > 0 ? (
            <div className={styles.leadershipGrid}>
              {members.map((member) => {
                const slug = getProfileSlug(member)
                const imageUrl = resolveMediaUrl(member.headshot)
                const profileType = formatLabel(member.profileType)
                const department = formatLabel(member.department)

                return (
                  <article className={styles.leaderCard} key={member.id}>
                    <Link
                      href={`/about/leadership/${slug}`}
                      className={styles.leaderCardLink}
                      aria-label={`Read more about ${member.fullName}`}
                    >
                      <div className={styles.leaderImageWrap}>
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={
                              member.headshot?.alt ||
                              `${member.fullName} headshot`
                            }
                            className={styles.leaderImage}
                            loading="lazy"
                          />
                        ) : (
                          <div className={styles.initialsFallback}>
                            {getInitials(member.fullName)}
                          </div>
                        )}
                      </div>

                      <div className={styles.leaderContent}>
                        <div className={styles.leaderMeta}>
                          <span>{department}</span>
                          <span>{profileType}</span>
                        </div>

                        <h3>{member.fullName}</h3>

                        {member.roleTitle ? <h4>{member.roleTitle}</h4> : null}

                        {member.shortBio ? (
                          <p>{cleanText(member.shortBio)}</p>
                        ) : (
                          <p>
                            Leadership profile details are being prepared for
                            publication.
                          </p>
                        )}

                        <span className={styles.readMore}>
                          View Profile
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p className={styles.sectionTag}>No Profiles Found</p>
              <h3>Leadership profiles are not available yet.</h3>
              <p>
                Confirm that team members are active, published, and marked to
                show on the leadership section in Payload CMS.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="leadership-cta-title">
        <div className={styles.ctaInner}>
          <div className={styles.ctaBox}>
            <div>
              <p className={styles.sectionTag}>Connect With IMA</p>
              <h2 id="leadership-cta-title">
                Building platforms for stories that deserve to be seen.
              </h2>
              <p>
                Partner with the Intercultural Media Alliance to support
                creative education, cultural preservation, media access, and
                community-centered storytelling.
              </p>
            </div>

            <a className={styles.ctaButton} href="mailto:info@imanational.org">
              Start a Conversation
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}