// MobileDrawer.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import MobileNav from '../MobileNav/MobileNav';
import MobileActions from '../MobileActions/MobileActions';
import styles from './MobileDrawer.module.css';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} 
        onClick={onClose}
        aria-hidden="true"
      />
      
      <div 
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''} glassDrawer`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className={styles.header}>
          <span className={styles.title}>Menu</span>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close menu">
            <X size={28} /> {/* Increased size for touch */ }
          </button>
        </div>

        <div className={styles.content}>
          <MobileNav onClose={onClose} />

          <div className={styles.utilitySection}>
            <span className={styles.sectionTitle}>More</span>
            <div className={styles.utilityLinks}>
              <Link href="/press" onClick={onClose} className={styles.utilityLink}>Press</Link>
              <Link href="/contact" onClick={onClose} className={styles.utilityLink}>Support</Link>
              <Link href="/careers" onClick={onClose} className={styles.utilityLink}>Careers</Link>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <MobileActions onClose={onClose} />
        </div>
      </div>
    </>
  );
}