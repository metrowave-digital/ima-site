// src/app/components/system/Footer/Mobile/MobileFooterSocials.tsx

import Link from 'next/link';
import { Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import styles from './MobileFooterSocials.module.css';

export function MobileFooterSocials() {
  return (
    <div
      className={styles.socials}
      aria-label="IMA social media"
    >
      <Link
        href="https://instagram.com/interculturalmediaalliance"
        aria-label="IMA on Instagram"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Facebook size={20} />
      </Link>

      <Link
        href="https://twitter.com/IMA_Alliance"
        aria-label="IMA on X"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Instagram size={20} />
      </Link>

      <Link
        href="https://youtube.com/@InterculturalMediaAlliance"
        aria-label="IMA on YouTube"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Youtube size={20} />
      </Link>

      <Link
        href="https://linkedin.com/company/intercultural-media-alliance"
        aria-label="IMA on LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Linkedin size={20} />
      </Link>
    </div>
  );
}