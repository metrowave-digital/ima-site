// src/app/components/system/Mobile/MobileLegal/MobileLegal.tsx
import Link from 'next/link';
import { FooterLink } from '@/services/footernav.api';
import styles from './MobileLegal.module.css';

interface MobileLegalProps {
  links: FooterLink[];
}

export function MobileLegal({ links }: MobileLegalProps) {
  return (
    <div className={styles.legal}>
      <nav aria-label="Legal links" className={styles.nav}>
        {links.map((item) => {
          const targetProps = item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
          return (
            <Link key={item.id} href={item.url} className={styles.link} {...targetProps}>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <span className={styles.copyright}>
        © {new Date().getFullYear()} Intercultural Media Alliance, Inc.
      </span>
    </div>
  );
}