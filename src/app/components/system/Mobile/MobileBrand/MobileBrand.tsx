// MobileBrand.tsx
'use client';

import Link from 'next/link';
import styles from './MobileBrand.module.css';

export default function MobileBrand() {
  return (
    <Link href="/" className={styles.brand} aria-label="Home">
      <div className={styles.logoDot}></div>
      <span className={styles.logoText}>IMA</span>
    </Link>
  );
}