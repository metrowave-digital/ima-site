"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  Eye,
  Handshake,
  Layers,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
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
      { threshold: 0.15 }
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
      "We believe every community deserves fair access to creative education, professional opportunities, and platforms for expression.",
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
      "We center underrepresented voices and support communities in telling their own stories with dignity, truth, and creative freedom.",
  },
  {
    title: "Education & Empowerment",
    icon: Lightbulb,
    description:
      "We create learning pathways that help youth, emerging creators, and professionals develop the skills, confidence, and leadership needed to succeed.",
  },
  {
    title: "Collaboration & Partnership",
    icon: Handshake,
    description:
      "We build meaningful partnerships across communities, industries, institutions, and cultures to expand opportunity and collective impact.",
  },
  {
    title: "Integrity & Trust",
    icon: ShieldCheck,
    description:
      "We lead with transparency, accountability, and ethical stewardship in service to our mission and the communities we represent.",
  },
  {
    title: "Legacy & Sustainability",
    icon: Layers,
    description:
      "We invest in programs, people, and cultural infrastructure that create lasting impact for future generations.",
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
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.bgTexture} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroGrid}>
            <Reveal>
              <div>
                <span className={styles.pageKicker}>About IMA</span>
                <h1 className={styles.heroTitle}>
                  Culture is not a sidebar.
                  <br />
                  It is the <span className={styles.textAccent}>story.</span>
                </h1>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <aside className={styles.heroCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.statusDot} />
                  <span className={styles.cardTag}>Institutional Profile</span>
                </div>

                <h2 className={styles.heroCardTitle}>
                  Building a home for multicultural media, arts, film, education,
                  and storytelling.
                </h2>

                <p className={styles.heroCardText}>
                  Intercultural Media Alliance exists to expand access, preserve
                  cultural heritage, celebrate excellence, and create pathways
                  for emerging talent to thrive.
                </p>

                <div className={styles.divider} />

                <nav className={styles.sectionMenu} aria-label="About page sections">
                  {SECTION_LINKS.map((link) => (
                    <a key={link.href} href={link.href} className={styles.menuLink}>
                      <span>{link.label}</span>
                      <ArrowRight size={16} />
                    </a>
                  ))}
                </nav>
              </aside>
            </Reveal>
          </div>

          <Reveal delay={250}>
            <a href="#our-story" className={styles.scrollCue}>
              <span>Explore the Alliance</span>
              <span className={styles.scrollIcon}>
                <ArrowDown size={18} />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="our-story" className={styles.story}>
        <div className={styles.storyInner}>
          <div className={styles.storyGrid}>
            <Reveal>
              <div className={styles.storyMedia}>
                <div className={styles.storyImagePanel}>
                  <span className={styles.imageLabel}>Media</span>
                  <span className={styles.imageLabel}>Arts</span>
                  <span className={styles.imageLabel}>Film</span>
                  <span className={styles.imageLabel}>Culture</span>
                </div>

                <div className={styles.storyBadge}>
                  <Award size={42} />
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className={styles.storyContent}>
                <span className={styles.sectionTag}>Our Story</span>

                <h2 className={styles.sectionTitle}>
                  A cultural institution for the creators, communities, and
                  stories too often left outside the frame.
                </h2>

                <div className={styles.bodyText}>
                  <p>
                    Intercultural Media Alliance was formed to recognize,
                    preserve, and advance the creative power of multicultural
                    communities. Our work sits at the intersection of media,
                    arts, film, education, and cultural storytelling.
                  </p>

                  <p>
                    We believe creative expression is more than entertainment.
                    It is memory, identity, opportunity, resistance, imagination,
                    and legacy. Through programs, public events, education, and
                    cultural initiatives, IMA helps underrepresented communities
                    gain access to the tools, platforms, and professional
                    pathways needed to lead.
                  </p>

                  <p>
                    Our story is still being written — by artists, educators,
                    filmmakers, storytellers, cultural workers, students,
                    partners, and communities who believe the future of media
                    must be more inclusive, more imaginative, and more just.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section id="mission-vision" className={styles.missionVision}>
        <div className={styles.missionInner}>
          <Reveal>
            <div className={styles.sectionIntro}>
              <span className={styles.sectionTag}>Mission & Vision</span>
              <h2 className={styles.largeTitle}>
                We preserve the past, honor the present, and build the creative
                future.
              </h2>
            </div>
          </Reveal>

          <div className={styles.missionGrid}>
            <Reveal delay={100}>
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

            <Reveal delay={200}>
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

      {/* MARQUEE */}
      <section className={styles.marqueeSection} aria-hidden="true">
        <div className={styles.marqueeContainer}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.marqueeItem}>
              <span>Equity</span>
              <div className={styles.marqueeCircle} />
              <span>Culture</span>
              <span>Storytelling</span>
              <div className={styles.marqueeLine} />
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section id="values" className={styles.values}>
        <div className={styles.valuesInner}>
          <div className={styles.valuesHeader}>
            <Reveal>
              <div>
                <span className={styles.sectionTag}>Values</span>
                <h2 className={styles.sectionTitle}>
                  The principles that shape how we serve, build, and lead.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className={styles.valuesLead}>
                These values guide IMA’s programs, partnerships, public
                platforms, and institutional decisions.
              </p>
            </Reveal>
          </div>

          <div className={styles.valuesGrid}>
            {VALUES.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={index * 80}>
                  <article className={styles.valueCard}>
                    <div className={styles.valueIcon}>
                      <Icon size={22} />
                    </div>

                    <span className={styles.valueNumber}>
                      [{String(index + 1).padStart(2, "0")}]
                    </span>

                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className={styles.leadership}>
        <div className={styles.leadershipInner}>
          <Reveal>
            <div className={styles.leadershipTop}>
              <div>
                <span className={styles.sectionTag}>Leadership</span>
                <h2 className={styles.largeTitle}>
                  Stewarding the mission with vision, accountability, and
                  cultural care.
                </h2>
              </div>

              <p>
                IMA’s leadership model brings together executive direction,
                board governance, creative expertise, and community partnership
                to support long-term institutional impact.
              </p>
            </div>
          </Reveal>

          <div className={styles.leadershipGrid}>
            {LEADERSHIP.map((leader, index) => (
              <Reveal key={leader.title} delay={index * 120}>
                <article className={styles.leaderCard}>
                  <span className={styles.leaderEyebrow}>{leader.eyebrow}</span>
                  <h3>{leader.title}</h3>
                  <h4>{leader.name}</h4>
                  <p>{leader.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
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
                <ArrowRight size={18} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}