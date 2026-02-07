// src/app/components/system/Mobile/MobileFooterBrand.tsx

import Image from 'next/image';
import styles from './MobileFooterBrand.module.css';
import { MobileFooterSocials } from './MobileFooterSocials';

export function MobileFooterBrand() {
  return (
    <div className={styles.brand}>
      <Image
        src="/ima-logo.svg"
        alt="Intercultural Media Alliance"
        width={120}
        height={40}
        priority
      />

      <p className={styles.tagline}>
        Advancing education, excellence, and legacy across multicultural media.
      </p>
      <MobileFooterSocials/>
    </div>
  );
}