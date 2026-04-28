// src/app/components/system/Mobile/MobileFooterBrand/MobileFooterBrand.tsx
import { FooterSocials } from '../../Footer/FooterSocials/FooterSocials';
import { SocialLink } from '@/services/footernav.api';
import styles from './MobileFooterBrand.module.css';

interface MobileFooterBrandProps {
  socialLinks: SocialLink[];
}

export function MobileFooterBrand({ socialLinks }: MobileFooterBrandProps) {
  return (
    <div className={styles.brand}>
      <span className="gradientText" style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '0.1em' }}>IMA</span>
      <p className={styles.tagline}>
        Advancing education, excellence, and legacy across multicultural media.
      </p>
      {/* Reusing Desktop Socials for mobile since it maps beautifully natively */}
      <div className={styles.socialWrapper}>
        <FooterSocials links={socialLinks} />
      </div>
    </div>
  );
}