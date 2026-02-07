// src/app/components/system/Footer/FooterBrand.tsx

import Image from 'next/image';
import styles from './FooterBrand.module.css';
import { FooterSocials } from '../FooterSocials/FooterSocials';

export function FooterBrand() {
  return (
    <div className={styles.brand}>
      <Image
        src="/ima-logo.svg"
        alt="Intercultural Media Alliance"
        width={140}
        height={48}
        priority
      />
      <p className={styles.tagline}>
        A global intercultural media institution advancing education,
        excellence, and legacy.
      </p>
      <FooterSocials/>
    </div>
  );
}