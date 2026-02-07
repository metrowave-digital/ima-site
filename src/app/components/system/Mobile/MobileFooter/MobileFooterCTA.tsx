// src/app/components/system/Mobile/MobileFooterCTA.tsx

'use client';

import Link from 'next/link';
import styles from './MobileFooterCTA.module.css';

export function MobileFooterCTA() {
  return (
    <section
      className={styles.cta}
      aria-labelledby="mobile-footer-cta-heading"
    >
      <h3 id="mobile-footer-cta-heading" className={styles.heading}>
        Support the Future of Multicultural Media
      </h3>

      <p className={styles.copy}>
        Your support fuels education, preservation, and creative opportunity
        across cultures.
      </p>

      <Link
        href="/donate"
        className={styles.button}
        aria-label="Donate to Intercultural Media Alliance"
      >
        Donate
      </Link>
    </section>
  );
}