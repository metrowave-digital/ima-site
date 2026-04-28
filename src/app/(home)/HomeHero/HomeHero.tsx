// src/app/(home)/HomeHero/HomeHero.tsx
'use client';

import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import styles from './HomeHero.module.css';

export default function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Atmospheric Background Glow */}
      <div className={styles.backgroundGlow} aria-hidden="true" />
      
      {/* Optional: Background Image / Video Overlay */}
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      <div className={`container ${styles.contentWrapper}`}>
        <div className={styles.content}>
          
          <div className={styles.eyebrowWrapper}>
            <span className={styles.eyebrowDot} />
            <span className={styles.eyebrowText}>The Future of Storytelling</span>
          </div>

          <h1 id="hero-heading" className={styles.heading}>
            Advancing Excellence in <br className={styles.desktopBreak} />
            <span className="gradientText">Multicultural Media</span>
          </h1>

          <p className={styles.description}>
            The Intercultural Media Alliance is a global institution dedicated to 
            education, preservation, and creating unparalleled opportunities for 
            creators across all communities.
          </p>

          <div className={styles.actions}>
            <Link href="/programs" className={styles.primaryBtn}>
              Explore Programs
              <ArrowRight size={16} />
            </Link>
            
            {/* Using the glassCard utility from globals.css for the secondary button */}
            <button className={`${styles.secondaryBtn} glassCard`}>
              <Play size={16} className="accentText" />
              Watch the Reel
            </button>
          </div>

          {/* Quick Stats / Trust Indicators */}
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <span className={styles.metricValue}>50+</span>
              <span className={styles.metricLabel}>City Partners</span>
            </div>
            <div className={styles.divider} aria-hidden="true" />
            <div className={styles.metric}>
              <span className={styles.metricValue}>10k+</span>
              <span className={styles.metricLabel}>Alumni Network</span>
            </div>
            <div className={styles.divider} aria-hidden="true" />
            <div className={styles.metric}>
              <span className={styles.metricValue}>2026</span>
              <span className={styles.metricLabel}>Awards Open</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}