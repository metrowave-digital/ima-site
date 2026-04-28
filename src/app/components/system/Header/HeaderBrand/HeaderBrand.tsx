// HeaderBrand.tsx
'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import styles from './HeaderBrand.module.css';

interface HeaderBrandProps {
  onMenuToggle: () => void;
}

export default function HeaderBrand({ onMenuToggle }: HeaderBrandProps) {
  return (
    <div className={styles.brandContainer}>
      <button 
        className={styles.hamburgerBtn} 
        onClick={onMenuToggle}
        aria-label="Open secondary menu"
      >
        <Menu size={20} />
      </button>

      <div className={styles.divider} aria-hidden="true"></div>

      <Link href="/" className={styles.brandLink} aria-label="Home">
        <div className={styles.logoDot}></div>
        <span className={styles.logoText}>IMA Academy</span>
      </Link>
    </div>
  );
}