// src/app/page.tsx

import Image from 'next/image';
import styles from './page.module.css';
import { NewsletterForm } from './components/Forms/NewsletterForm/NewsletterForm';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {/* Brand */}
        <Image
          src="/ima-logo.svg"
          alt="Intercultural Media Alliance"
          width={160}
          height={56}
          priority
        />

        {/* Headline */}
        <h1 className={styles.title}>
          We’re Building What’s Next
        </h1>

        <p className={styles.copy}>
          Intercultural Media Alliance is undergoing a comprehensive redesign
          as we prepare to launch the next phase of our institutional programs,
          platforms, and public offerings.
        </p>
{/* Status */}
        <div className={styles.status}>
          Redesign in Progress
        </div>
        {/* Soft Launch Window */}
        <div className={styles.launchWindow}>
          <span className={styles.launchLabel}>Soft Launch Window</span>
          <span className={styles.launchDate}>February 2026</span>
        </div>

        {/* Festival Teaser */}
        <section className={styles.festival}>
          <h2>Nexus Festival</h2>
          <p>
            Our inaugural multidisciplinary festival will bring together
            film, theatre, new media, live events, and cultural storytelling
            from across communities and continents.
          </p>
          <span className={styles.festivalTag}>
            Launching 2028
          </span>
        </section>

        {/* Newsletter / Interest Form */}
        <section className={styles.newsletter}>
          <NewsletterForm variant="default" />
        </section>
      </main>
    </div>
  );
}