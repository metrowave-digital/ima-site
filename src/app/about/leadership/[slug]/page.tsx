import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import styles from './LeadershipDetail.module.css'

export const revalidate = 300

const CMS_URL = (
  process.env.NEXT_PUBLIC_IMA_CMS_URL ??
  process.env.NEXT_PUBLIC_CMS_URL ??
  'https://cms.imanational.org'
).replace(/\/$/, '')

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

interface CommitteeAssignment {
  id?: string | null
  position?: string | null
  committeeName?: string | null
  committee_name?: string | null
}

interface TeamMemberSeo {
  title?: string | null
  description?: string | null
  image?: MediaAsset | null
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
  committees?: CommitteeAssignment[] | null
  headshot?: MediaAsset | null
  location?: string | null
  shortBio?: string | null
  longBio?: string | null
  email?: string | null
  phone?: string | null
  socialLinks?: SocialLink[] | null
  seo?: TeamMemberSeo | null
  createdAt?: string | null
  updatedAt?: string | null
}

interface TeamMembersResponse {
  docs?: TeamMember[]
}

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

async function getTeamMemberBySlug(slug: string): Promise<TeamMember | null> {
  try {
    const url = new URL('/api/team-members', CMS_URL)

    url.searchParams.set('where[slug][equals]', slug)
    url.searchParams.set('where[isActive][equals]', 'true')
    url.searchParams.set('depth', '2')
    url.searchParams.set('limit', '1')

    const response = await fetch(url.toString(), {
      next: { revalidate },
    })

    if (!response.ok) {
      console.error('Failed to fetch team member:', response.status)
      return null
    }

    const data = (await response.json()) as TeamMembersResponse

    return data.docs?.[0] ?? null
  } catch (error) {
    console.error('Failed to load team member:', error)
    return null
  }
}

async function getLeadershipMembers(): Promise<TeamMember[]> {
  try {
    const url = new URL('/api/team-members', CMS_URL)

    url.searchParams.set('where[isActive][equals]', 'true')
    url.searchParams.set('where[showOnLeadershipSection][equals]', 'true')
    url.searchParams.set('sort', 'createdAt')
    url.searchParams.set('depth', '2')
    url.searchParams.set('limit', '100')

    const response = await fetch(url.toString(), {
      next: { revalidate },
    })

    if (!response.ok) {
      console.error('Failed to fetch leadership members:', response.status)
      return []
    }

    const data = (await response.json()) as TeamMembersResponse

    return (data.docs ?? [])
      .filter((member) => member.isActive !== false)
      .sort((a, b) => {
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

export async function generateStaticParams() {
  const members = await getLeadershipMembers()

  return members
    .filter((member) => member.slug)
    .map((member) => ({
      slug: member.slug as string,
    }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const member = await getTeamMemberBySlug(slug)

  if (!member) {
    return {
      title: 'Leader Not Found | Intercultural Media Alliance',
    }
  }

  const title =
    member.seo?.title ||
    `${member.fullName} | Leadership | Intercultural Media Alliance`

  const description =
    member.seo?.description ||
    member.shortBio ||
    `Learn more about ${member.fullName}, ${member.roleTitle || 'a leader'} at the Intercultural Media Alliance.`

  const seoImage = resolveMediaUrl(member.seo?.image || member.headshot)

  return {
    title,
    description: cleanText(description),
    openGraph: {
      title,
      description: cleanText(description),
      images: seoImage ? [{ url: seoImage }] : undefined,
    },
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

function getParagraphs(value?: string | null): string[] {
  return cleanText(value)
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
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

function getCommitteeName(committee: CommitteeAssignment): string {
  return cleanText(committee.committeeName || committee.committee_name || '')
}

function getValidCommittees(member: TeamMember): CommitteeAssignment[] {
  return (member.committees ?? []).filter((committee) => {
    const committeeName = getCommitteeName(committee)
    const position = cleanText(committee.position)

    return Boolean(committeeName || position)
  })
}

function renderInlineText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>
    }

    return part
  })
}

function getNeighborMembers(members: TeamMember[], currentSlug: string) {
  const index = members.findIndex((member) => getProfileSlug(member) === currentSlug)

  if (index === -1) {
    return {
      previous: null,
      next: null,
    }
  }

  return {
    previous: members[index - 1] ?? null,
    next: members[index + 1] ?? null,
  }
}

export default async function LeadershipDetailPage({ params }: PageProps) {
  const { slug } = await params
  const [member, members] = await Promise.all([
    getTeamMemberBySlug(slug),
    getLeadershipMembers(),
  ])

  if (!member) notFound()

  const imageUrl = resolveMediaUrl(member.headshot)
  const profileType = formatLabel(member.profileType)
  const department = formatLabel(member.department)
  const paragraphs = getParagraphs(member.longBio || member.shortBio)
  const committees = getValidCommittees(member)
  const { previous, next } = getNeighborMembers(members, slug)

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="leader-title">
        <div className={styles.bgTexture} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/about">About</Link>
            <span>/</span>
            <Link href="/about/leadership">Leadership</Link>
            <span>/</span>
            <span>{member.fullName}</span>
          </nav>

          <Link href="/about/leadership" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Leadership
          </Link>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.pageKicker}>{department}</p>

              <h1 id="leader-title" className={styles.heroTitle}>
                {member.fullName}
              </h1>

              {member.roleTitle ? (
                <p className={styles.roleTitle}>{member.roleTitle}</p>
              ) : null}

              {member.shortBio ? (
                <p className={styles.heroLead}>{cleanText(member.shortBio)}</p>
              ) : null}

              <div className={styles.metaGrid}>
                <div className={styles.metaCard}>
                  <span>Profile Type</span>
                  <strong>{profileType}</strong>
                </div>

                <div className={styles.metaCard}>
                  <span>Department</span>
                  <strong>{department}</strong>
                </div>

                {member.location ? (
                  <div className={styles.metaCard}>
                    <span>Location</span>
                    <strong>{member.location}</strong>
                  </div>
                ) : null}
              </div>
            </div>

            <aside className={styles.portraitCard} aria-label="Leader portrait">
              <div className={styles.portraitFrame}>
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={member.headshot?.alt || `${member.fullName} portrait`}
                    className={styles.portraitImage}
                  />
                ) : (
                  <div className={styles.initialsFallback}>
                    {getInitials(member.fullName)}
                  </div>
                )}
              </div>

              <div className={styles.portraitInfo}>
                <div className={styles.cardHeader}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  <span className={styles.cardTag}>Leadership Profile</span>
                </div>

                <h2>{member.fullName}</h2>

                {member.roleTitle ? <p>{member.roleTitle}</p> : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.contentSection} aria-label="Biography">
        <div className={styles.contentInner}>
          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <p className={styles.sectionTag}>Contact</p>

              <div className={styles.contactList}>
                {member.email ? (
                  <a href={`mailto:${member.email}`}>
                    <Mail size={16} aria-hidden="true" />
                    <span>{member.email}</span>
                  </a>
                ) : null}

                {member.phone ? (
                  <a href={`tel:${member.phone}`}>
                    <Phone size={16} aria-hidden="true" />
                    <span>{member.phone}</span>
                  </a>
                ) : null}

                {member.location ? (
                  <div>
                    <MapPin size={16} aria-hidden="true" />
                    <span>{member.location}</span>
                  </div>
                ) : null}

                {member.socialLinks
                  ?.filter((link) => link.url)
                  .map((link) => (
                    <a
                      href={link.url ?? '#'}
                      target="_blank"
                      rel="noreferrer"
                      key={link.id ?? link.url}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>
                        {link.label || formatLabel(link.platform) || 'Visit'}
                      </span>
                    </a>
                  ))}
              </div>
            </div>

            {committees.length > 0 ? (
              <div className={styles.sidebarCard}>
                <p className={styles.sectionTag}>Committees</p>

                <div className={styles.contactList}>
                  {committees.map((committee, index) => {
                    const committeeName = getCommitteeName(committee)
                    const position = cleanText(committee.position)

                    return (
                      <div key={committee.id ?? `${committeeName}-${position}-${index}`}>
                        <ShieldCheck size={16} aria-hidden="true" />
                        <span>
                          {position ? <strong>{position}</strong> : null}
                          {position && committeeName ? ' — ' : null}
                          {committeeName}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </aside>

          <article className={styles.article}>
            <p className={styles.sectionTag}>Biography</p>

            <h2>
              Leadership shaped by story, service, and cultural stewardship.
            </h2>

            {paragraphs.length > 0 ? (
              <div className={styles.bodyText}>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{renderInlineText(paragraph)}</p>
                ))}
              </div>
            ) : (
              <div className={styles.bodyText}>
                <p>
                  This leadership biography is being prepared for publication.
                </p>
              </div>
            )}
          </article>
        </div>
      </section>

      <section className={styles.navigationSection} aria-label="Profile navigation">
        <div className={styles.navigationInner}>
          {previous ? (
            <Link
              href={`/about/leadership/${getProfileSlug(previous)}`}
              className={styles.navCard}
            >
              <span>Previous Leader</span>
              <strong>{previous.fullName}</strong>
            </Link>
          ) : (
            <div className={`${styles.navCard} ${styles.navCardDisabled}`}>
              <span>Previous Leader</span>
              <strong>Start of Roster</strong>
            </div>
          )}

          {next ? (
            <Link
              href={`/about/leadership/${getProfileSlug(next)}`}
              className={styles.navCard}
            >
              <span>Next Leader</span>
              <strong>
                {next.fullName}
                <ArrowRight size={16} aria-hidden="true" />
              </strong>
            </Link>
          ) : (
            <div className={`${styles.navCard} ${styles.navCardDisabled}`}>
              <span>Next Leader</span>
              <strong>End of Roster</strong>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}