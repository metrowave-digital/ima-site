// src/app/(home)/page.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Award, Plus } from 'lucide-react';
import HomeHero from './(home)/HomeHero/HomeHero'; // Make sure this path matches your folder structure
import styles from './page.module.css';

// --- Intersection Observer for Reveal Animations ---
const useReveal = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });

    const el = ref.current;
    if (el) observer.observe(el);
    return () => {
        if (el) observer.unobserve(el);
    };
  }, []);

  return [ref, isRevealed] as const;
};

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const [ref, isRevealed] = useReveal();
  return (
    <div 
      ref={ref} 
      className={`${styles.reveal} ${isRevealed ? styles.revealVisible : styles.revealHidden}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Mock Content ---
const EXHIBITS = [
  { id: '01', title: "Fluid Dynamics", tags: ["Film", "Visual Art"], img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200" },
  { id: '02', title: "Acoustic Architecture", tags: ["Sound", "Design"], img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=1200" },
  { id: '03', title: "The Human Algorithm", tags: ["AI", "Media"], img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" },
];

export default function Home() {
  return (
    <div className={styles.container}>

      {/* --- CINEMATIC HERO --- */}
      <HomeHero />

      {/* --- FEATURED EXHIBITS --- */}
      <section className={styles.exhibits}>
        <div className={styles.exhibitsInner}>
          <div className={styles.exhibitsHeader}>
            <Reveal>
              <div>
                <span className={styles.sectionTag}>Archive 02</span>
                <h2 className={styles.sectionTitle}>Curated Selections</h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className={styles.plusIcon}>
                <Plus size={32} />
              </div>
            </Reveal>
          </div>

          <div className={styles.exhibitsGrid}>
            {EXHIBITS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 150}>
                <div className={styles.card}>
                  <div className={styles.cardImageWrap}>
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className={styles.cardImage}
                    />
                  </div>
                  <div className={styles.cardInfo}>
                    <div>
                      <h4 className={styles.cardTitle}>{item.title}</h4>
                      <div className={styles.cardTags}>
                        {item.tags.map(tag => (
                          <span key={tag} className={styles.cardTag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <span className={styles.cardId}>[{item.id}]</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- THE ACADEMY VISION --- */}
      <section className={styles.vision}>
        <div className={styles.visionInner}>
          <div className={styles.visionGrid}>
            <Reveal delay={0}>
               <div className={styles.visionImgWrap}>
                 <img 
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200" 
                    alt="Creative space" 
                    className={styles.visionImg}
                 />
                 <div className={styles.visionBadge}>
                    <Award size={48} />
                 </div>
               </div>
            </Reveal>
            <div>
              <Reveal delay={200}>
                <span className={styles.sectionTag}>Our Purpose</span>
                <h3 className={styles.visionTitle}>
                  Cultivating the <br/>
                  <span className={styles.italicLight}>Creative Elite.</span>
                </h3>
                <div className={styles.visionText}>
                  <p>
                    The Intercultural Media Alliance serves as a bridge between established institutional mastery and the disruptive energy of new media.
                  </p>
                  <p>
                    Through rigorous curation and international awards, we identify artists who are not just following trends, but defining the next century of cinematic and sonic language.
                  </p>
                </div>
                <button className={styles.btnManifesto}>
                  <span className={styles.manifestoLine}></span>
                  <span className={styles.manifestoText}>The Manifesto</span>
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- AWARDS MARQUEE STYLE --- */}
      <section className={styles.marqueeSection} aria-hidden="true">
        <div className={styles.marqueeContainer}>
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className={styles.marqueeItem}>
              <span>NEXUS</span>
              <div className={styles.marqueeCircle}></div>
              <span>HONORS</span>
              <span>2026</span>
              <div className={styles.marqueeLine}></div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTACT / CTA --- */}
      <section className={styles.contact}>
        <div className={styles.contactInner}>
          <div className={styles.contactBox}>
            <Reveal>
              <div className={styles.contactGrid}>
                <div>
                  <h2 className={styles.contactTitle}>Apply for the <br/> Nexus Award.</h2>
                  <p className={styles.contactDesc}>
                    Submission window for the 2026 Honors cycle is now open. 
                    Be part of the definitive media arts record.
                  </p>
                  <div className={styles.btnGroup}>
                    <button className={styles.btnPrimary}>
                      Start Application
                    </button>
                    <button className={styles.btnSecondary}>
                      View Categories
                    </button>
                  </div>
                </div>
                {/* Decorative Geometric Spinner */}
                <div className={styles.spinWrapper} aria-hidden="true">
                  <div className={styles.spinInner1}>
                    <div className={styles.spinInner2}></div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NO FOOTER HERE - Handled Globally by layout.tsx */}
    </div>
  );
}