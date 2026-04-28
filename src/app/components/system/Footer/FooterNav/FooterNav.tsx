// src/app/components/system/Footer/FooterNav/FooterNav.tsx
import Link from 'next/link';
import { FooterColumn } from '@/services/footernav.api';
import styles from './FooterNav.module.css';

interface FooterNavProps {
  columns: FooterColumn[];
}

export function FooterNav({ columns }: FooterNavProps) {
  return (
    <nav className={styles.nav} aria-label="Footer navigation">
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