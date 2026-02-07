// src/app/components/system/Footer/FooterCTA.tsx

import Link from 'next/link';
import styles from './FooterCTA.module.css';

export function FooterCTA() {
  return (
    <div className={styles.cta}>
      <h3>Support the Future of Multicultural Media</h3>
      <p>
        Your support powers education, preservation, and creative opportunity.
      </p>
      <Link href="/donate" className={styles.button}>
        Donate
      </Link>
    </div>
  );
}