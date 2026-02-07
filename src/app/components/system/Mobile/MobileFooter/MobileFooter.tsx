// src/app/components/system/Footer/Mobile/MobileFooter.tsx

import { MobileFooterBrand } from './MobileFooterBrand';
import { MobileFooterCTA } from './MobileFooterCTA';
import { MobileLegal } from './MobileLegal';

import styles from './MobileFooter.module.css';

export function MobileFooter() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <MobileFooterBrand />
      <MobileFooterCTA />
      <MobileLegal />
    </footer>
  );
}