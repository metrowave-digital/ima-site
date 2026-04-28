// src/app/components/system/Footer/FooterCTA/FooterCTA.tsx
import Link from 'next/link';
import styles from './FooterCTA.module.css';

export function FooterCTA() {
  return (
    <div className={styles.cta}>
      <h3 className={styles.heading}>Support the Future of Multicultural Media</h3>
      <p className={styles.copy}>
        Your support powers education, preservation, and creative opportunity.
      </p>
      <Link href="/donate" className={styles.button}>
        Donate
      </Link>
    </div>
  );
}