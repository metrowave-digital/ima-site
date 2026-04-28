// src/app/components/system/Footer/FooterBrand/FooterBrand.tsx
import Image from 'next/image';
import { FooterSocials } from '../FooterSocials/FooterSocials';
import { SocialLink } from '@/services/footernav.api';
import styles from './FooterBrand.module.css';

interface FooterBrandProps {
  socialLinks: SocialLink[];
}

export function FooterBrand({ socialLinks }: FooterBrandProps) {
  return (
    <div className={styles.brand}>
      {/* Fallback to text if SVG is missing, but assuming you have it */}
      <div className={styles.logoWrapper}>
        <span className="gradientText" style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '0.1em' }}>IMA</span>
      </div>
      <p className={styles.tagline}>
        A global intercultural media institution advancing education,
        excellence, and legacy.
      </p>
      <FooterSocials links={socialLinks} />
    </div>
  );
}