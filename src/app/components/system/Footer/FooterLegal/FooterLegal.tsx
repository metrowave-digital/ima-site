// src/app/components/system/Footer/FooterLegal/FooterLegal.tsx
import Link from 'next/link';
import { FooterLink } from '@/services/footernav.api';
import styles from './FooterLegal.module.css';

interface FooterLegalProps {
  links: FooterLink[];
}

export function FooterLegal({ links }: FooterLegalProps) {
  return (
    <div className={styles.legal}>
      <span className={styles.copyright}>© {new Date().getFullYear()} Intercultural Media Alliance, Inc.</span>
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
    </div>
  );
}