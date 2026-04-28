// UtilityBar.tsx
'use client';

import Link from 'next/link';
import styles from './UtilityBar.module.css';

export default function UtilityBar() {
  return (
    <div className={styles.utilityBar} role="navigation" aria-label="Utility top bar">
      <div className={styles.inner}>
        <div className={styles.announcement}>
          <span>Applications for 2026 Honors are now open.</span>
        </div>
        <div className={styles.links}>
          <Link href="/press" className={styles.link}>Press</Link>
          <Link href="/contact" className={styles.link}>Support</Link>
          <Link href="/careers" className={styles.link}>Careers</Link>
        </div>
      </div>
    </div>
  );
}