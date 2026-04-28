// src/app/components/system/Mobile/MobileFooterNav/MobileFooterNav.tsx
// (NEW: Ensure mobile users get the API columns!)
import Link from 'next/link';
import { FooterColumn } from '@/services/footernav.api';
import styles from './MobileFooterNav.module.css';

interface MobileFooterNavProps {
  columns: FooterColumn[];
}

export function MobileFooterNav({ columns }: MobileFooterNavProps) {
  return (
    <nav className={styles.nav} aria-label="Mobile Footer Navigation">
      {columns.map((column) => (
        <div key={column.id} className={styles.section}>
          <h4 className={styles.heading}>{column.title}</h4>
          <ul className={styles.list}>
            {column.links.map((item) => {
              const targetProps = item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
              return (
                <li key={item.id}>
                  <Link href={item.url} className={styles.link} {...targetProps}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}