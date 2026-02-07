'use client';

import { useEffect, useRef, useState } from 'react';

import UtilityBar from './UtilityBar/UtilityBar';

import HeaderBrand from './HeaderBrand/HeaderBrand';
import HeaderNav from './HeaderNav/HeaderNav';
import HeaderActions from './HeaderActions/HeaderActions';

import MobileHeader from '../Mobile/MobileHeader/MobileHeader';
import MobileNav from '../Mobile/MobileNav/MobileNav';
import MobileActions from '../Mobile/MobileActions/MobileActions';
import MobileDrawer from '../Mobile/MobileDrawer/MobileDrawer';

import styles from './Header.module.css';

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  /* -------------------------------------------
     Scroll behavior (batched for performance)
  ------------------------------------------- */
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;

      ticking.current = true;

      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;

        setIsShrunk(currentY > 24);

        if (currentY > lastScrollY.current && currentY > 80) {
          setIsHidden(true);
        } else {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* -------------------------------------------
     Mobile menu open (haptic + safe)
  ------------------------------------------- */
  function openMobileMenu() {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    setMobileNavOpen(true);
  }

  return (
    <>
      <UtilityBar />

      {/* Desktop Header */}
      <header
  className={[
    styles.header,
    isHidden && 'headerHidden'
      ? 'headerGlassBase'
      : isShrunk
      ? 'headerGlassElevated'
      : 'headerGlassSoft',
  ]
    .filter(Boolean)
    .join(' ')}
  role="banner"
>
        <div className={styles.inner}>
          <div className={styles.desktopOnly}>
            <HeaderBrand />
          </div>

          <div className={styles.desktopOnly}>
            <HeaderNav />
          </div>

          <div className={styles.desktopOnly}>
            <HeaderActions />
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <MobileHeader
        isShrunk={isShrunk}
        isHidden={isHidden}
        onMenuOpen={openMobileMenu}
        aria-controls="mobile-navigation"
        aria-expanded={mobileNavOpen}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
  open={mobileNavOpen}
  onClose={() => setMobileNavOpen(false)}
  title="Menu"
  position="bottom"
  enableSwipeToClose
  closeOnRouteChange
>
  <MobileNav />
  <MobileActions />
</MobileDrawer>
    </>
  );
}