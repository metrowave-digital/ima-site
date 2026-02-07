// src/app/components/system/Footer/Footer.tsx

import { FooterBrand } from './FooterBrand/FooterBrand';
import { FooterNav } from './FooterNav/FooterNav';
import { FooterCTA } from './FooterCTA/FooterCTA';
import { FooterLegal } from './FooterLegal/FooterLegal';

import { MobileFooter } from '../../system/Mobile/MobileFooter/MobileFooter'

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {/* ===============================
          Desktop Footer
          =============================== */}
      <div className={styles.desktop}>
        <div className={styles.top}>
          <FooterBrand />
          <FooterNav />
          <FooterCTA />
        </div>

        <div className={styles.bottom}>
          <FooterLegal />
        </div>
      </div>

      {/* ===============================
          Mobile Footer
          =============================== */}
      <div className={styles.mobile}>
        <MobileFooter />
      </div>
    </footer>
  );
}