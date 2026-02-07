// src/app/components/system/Mobile/MobileLegal.tsx

import Link from 'next/link';
import { FOOTER_LEGAL } from '../../config/navigationConfig';
import styles from './MobileLegal.module.css';

export function MobileLegal() {
  return (
    <div className={styles.legal}>
      <nav aria-label="Legal links">
        {FOOTER_LEGAL.map(item => (
          <Link key={item.label} href={item.href!}>
            {item.label}
          </Link>
        ))}
      </nav>

      <span className={styles.copyright}>
        © {new Date().getFullYear()} Intercultural Media Alliance, Inc.
      </span>
    </div>
  );
}