// MobileHeader.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu } from 'lucide-react';
import MobileBrand from '../MobileBrand/MobileBrand';
import MobileDrawer from '../MobileDrawer/MobileDrawer';
import styles from './MobileHeader.module.css';

export default function MobileHeader() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        
        setIsShrunk(currentY > 32);
        
        if (currentY > lastScrollY.current && currentY > 100 && !isDrawerOpen) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDrawerOpen]);

  return (
    <div className={styles.mobileWrapper}>
      <header 
        className={`${styles.mobileHeader} ${isHidden ? styles.hidden : ''} ${isShrunk ? `glassHeader ${styles.shrunk}` : styles.top}`}
      >
        <div className={styles.inner}>
          <MobileBrand />
          <button 
            className={styles.hamburger} 
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open mobile menu"
          >
            <Menu size={28} /> {/* Increased size for mobile touch */}
          </button>
        </div>
      </header>

      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}