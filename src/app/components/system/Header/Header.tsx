// Header.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import UtilityBar from './UtilityBar/UtilityBar';
import HeaderBrand from './HeaderBrand/HeaderBrand';
import HeaderNav from './HeaderNav/HeaderNav';
import HeaderActions from './HeaderActions/HeaderActions';
import SideMenu from './SideMenu/SideMenu';
import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
        
        if (currentY > lastScrollY.current && currentY > 100 && !isMenuOpen) {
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
  }, [isMenuOpen]);

  return (
    <>
      <div className={`${styles.headerWrapper} ${isHidden ? styles.headerHidden : ''}`}>
        <UtilityBar />
        
        <header 
          className={`${styles.headerMain} ${isShrunk ? `glassHeader ${styles.headerShrunk}` : styles.headerTop}`} 
          role="banner"
        >
          <div className={styles.inner}>
            <div className={styles.leftGroup}>
              <HeaderBrand onMenuToggle={() => setIsMenuOpen(true)} />
              <div className={styles.desktopOnly}>
                <HeaderNav />
              </div>
            </div>

            <div className={styles.rightGroup}>
              <HeaderActions />
            </div>
          </div>
        </header>
      </div>

      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}