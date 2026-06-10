"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Eye,
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Link from 'next/link'
import styles from "./AboutPage.module.css";

const useReveal = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return [ref, isRevealed] as const;
};

const Reveal = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  const [ref, isRevealed] = useReveal();

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${
        isRevealed ? styles.revealVisible : styles.revealHidden
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SECTION_LINKS = [
  { label: "Our Story", href: "/about#our-story" },
  { label: "Mission & Vision", href: "/about#mission-vision" },
  { label: "Values", href: "/about#values" },
  { label: "Leadership", href: "/about#leadership" },
];

const VALUES = [
  {
    title: "Equity & Access",
    icon: Users,
    description:
      "Every community deserves fair access to creative education, professional opportunities, and platforms for expression.",
  },
  {
    title: "Cultural Stewardship",
    icon: BookOpen,
    description:
      "We honor the histories, traditions, and stories that shape identity, memory, and belonging across cultures.",
  },
  {
    title: "Creative Excellence",
    icon: Sparkles,
    description:
      "We celebrate bold imagination, artistic discipline, and innovation across media, film, arts, and live performance.",
  },
  {
    title: "Authentic Representation",
    icon: Eye,
    description:
      "We center underrepresented voices and support communities in telling their own stories with dignity and truth.",
  },
  {
    title: "Education & Empowerment",
    icon: Lightbulb,
    description:
      "We create learning pathways that help youth, emerging creators, and professionals grow in skill and leadership.",
  },
  {
    title: "Collaboration & Partnership",
    icon: Handshake,
    description:
      "We build meaningful partnerships across communities, industries, institutions, and cultures.",
  },
  {
    title: "Integrity & Trust",
    icon: ShieldCheck,
    description:
      "We lead with transparency, accountability, and ethical stewardship in service to our mission.",
  },
  {
    title: "Legacy & Sustainability",
    icon: Layers,
    description:
      "We invest in programs, people, and cultural infrastructure that create lasting impact.",
  },
];

const LEADERSHIP = [
  {
    eyebrow: "Executive Leadership",
    title: "President & CEO",
    name: "Karesse R. Clemons",
    description:
      "Guiding the organization’s institutional vision, creative strategy, partnerships, and long-term cultural impact.",
  },
  {
    eyebrow: "Governance",
    title: "Board of Directors",
    name: "IMA Board Leadership",
    description:
      "Providing oversight, accountability, strategic counsel, and fiduciary stewardship for the organization’s mission.",
  },
  {
    eyebrow: "Community & Industry",
    title: "Advisory Leadership",
    name: "Creative & Cultural Advisors",
    description:
      "Supporting programs, awards, education, cultural preservation, and community-centered initiatives across IMA.",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.container}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroInner}>
          <Reveal>
            <div className={styles.heroCopy}>
              <span className={styles.pageKicker}>About IMA</span>

              <h1 id="about-title" className={styles.heroTitle}>
                Multicultural media, arts, film, education, and storytelling.
              </h1>

              <p className={styles.heroLead}>
                Intercultural Media Alliance empowers underrepresented
                communities by expanding access to creative training, preserving
                cultural heritage, celebrating artistic excellence, and building
                pathways for emerging talent.
              </p>

              <nav className={styles.heroLinks} aria-label="About page sections">
                {SECTION_LINKS.map((link) => (
                  <a key={link.href} href={link.href}>
                    <span>{link.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="our-story" className={styles.story}>
        <div className={styles.sectionInner}>
          <div className={styles.splitSection}>
            <Reveal>
              <div>
                <span className={styles.sectionTag}>Our Story</span>
                <h2 className={styles.sectionTitle}>
                  A cultural institution for creators, communities, and stories
                  too often left outside the frame.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className={styles.bodyText}>
                <p>
                  Intercultural Media Alliance was formed to recognize,
                  preserve, and advance the creative power of multicultural
                  communities. Our work sits at the intersection of media, arts,
                  film, education, and cultural storytelling.
                </p>

                <p>
                  We believe creative expression is more than entertainment. It
                  is memory, identity, opportunity, imagination, and legacy.
                  Through programs, public events, education, and cultural
                  initiatives, IMA helps underrepresented communities gain access
                  to the tools, platforms, and professional pathways needed to
                  lead.
                </p>

                <p>
                  Our story is still being written by artists, educators,
                  filmmakers, storytellers, cultural workers, students,
                  partners, and communities who believe the future of media must
                  be more inclusive, imaginative, and just.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="mission-vision" className={styles.missionVision}>
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.sectionIntro}>
              <span className={styles.sectionTag}>Mission & Vision</span>
              <h2 className={styles.sectionTitle}>
                Preserving the past, honoring the present, and building the
                creative future.
              </h2>
            </div>
          </Reveal>

          <div className={styles.statementGrid}>
            <Reveal delay={80}>
              <article className={styles.statementCard}>
                <span className={styles.statementNumber}>01</span>
                <h3>Mission</h3>
                <p>
                  Intercultural Media Alliance empowers underrepresented
                  communities through media, arts, film, education, and cultural
                  storytelling. We expand access to creative training, preserve
                  cultural heritage, celebrate artistic excellence, and build
                  pathways for emerging talent to thrive in the global creative
                  economy.
                </p>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <article className={styles.statementCard}>
                <span className={styles.statementNumber}>02</span>
                <h3>Vision</h3>
                <p>
                  We envision a world where multicultural voices are fully seen,
                  heard, and valued — shaping a more connected, imaginative, and
                  empathetic future through the power of media, arts, and
                  storytelling.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="values" className={styles.values}>
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.sectionIntro}>
              <span className={styles.sectionTag}>Values</span>
              <h2 className={styles.sectionTitle}>
                The principles that shape how we serve, build, and lead.
              </h2>
            </div>
          </Reveal>

          <div className={styles.valuesGrid}>
            {VALUES.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={index * 55}>
                  <article className={styles.valueCard}>
                    <div className={styles.valueIcon} aria-hidden="true">
                      <Icon size={21} />
                    </div>

                    <div>
                      <span className={styles.valueNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3>{value.title}</h3>
                      <p>{value.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="leadership" className={styles.leadership}>
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.sectionIntro}>
              <span className={styles.sectionTag}>Leadership</span>
              <h2 className={styles.sectionTitle}>
                Stewarding the mission with vision, accountability, and cultural
                care.
              </h2>
            </div>
          </Reveal>

          <div className={styles.leadershipGrid}>
            {LEADERSHIP.map((leader, index) => (
              <Reveal key={leader.title} delay={index * 100}>
                <article className={styles.leaderCard}>
                  <span className={styles.leaderEyebrow}>{leader.eyebrow}</span>
                  <h3>{leader.title}</h3>
                  <h4>{leader.name}</h4>
                  <p>{leader.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <Link href="/about/leadership" className={styles.ctaButton}>
  Meet Our Leadership
  <ArrowRight size={16} aria-hidden="true" />
</Link>
          </Reveal>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.ctaBox}>
              <div>
                <span className={styles.sectionTag}>Join the Work</span>
                <h2>
                  Help build a more inclusive future for media, arts, and
                  storytelling.
                </h2>
                <p>
                  Partner with IMA through programs, sponsorship, education,
                  cultural initiatives, and community-centered creative work.
                </p>
              </div>

              <a href="/contact" className={styles.ctaButton}>
                <span>Connect With Us</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}