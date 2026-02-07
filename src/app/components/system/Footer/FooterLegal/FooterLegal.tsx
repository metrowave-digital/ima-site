// src/app/components/system/Footer/FooterLegal.tsx

import Link from 'next/link';
import { FOOTER_LEGAL } from '../../config/navigationConfig';
import styles from './FooterLegal.module.css';

export function FooterLegal() {
  return (
    <div className={styles.legal}>
      <span>© {new Date().getFullYear()} Intercultural Media Alliance, Inc.</span>
      <nav aria-label="Legal links">
        {FOOTER_LEGAL.map(item => (
          <Link key={item.label} href={item.href!}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}