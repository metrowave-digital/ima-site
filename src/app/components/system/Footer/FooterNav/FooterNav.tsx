// src/app/components/system/Footer/FooterNav.tsx

import Link from 'next/link';
import { FOOTER_NAV } from '../../config/navigationConfig';
import styles from './FooterNav.module.css';

export function FooterNav() {
  return (
    <nav className={styles.nav} aria-label="Footer navigation">
      {FOOTER_NAV.map(section => (
        <div key={section.title} className={styles.section}>
          <h4>{section.title}</h4>
          <ul>
            {section.items.map(item => (
              <li key={item.label}>
                <Link href={item.href!}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}