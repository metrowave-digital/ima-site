'use client';

import { Menu } from 'lucide-react';
import MobileBrand from '../MobileBrand/MobileBrand';
import styles from './MobileHeader.module.css';

interface MobileHeaderProps {
  onMenuOpen: () => void;
  isShrunk?: boolean;
  isHidden?: boolean;
}

export default function MobileHeader({
  onMenuOpen,
  isShrunk = false,
  isHidden = false,
}: MobileHeaderProps) {
  const isAtTop = !isShrunk && !isHidden;

  return (
    <header
      className={[
        styles.mobileHeader,
        isHidden && 'headerHidden',
        isAtTop
          ? 'headerGlassBase'
          : isShrunk
          ? 'headerGlassElevated'
          : 'headerGlassSoft',
      ]
        .filter(Boolean)
        .join(' ')}
      role="banner"
    >
      <MobileBrand />

      <button
        type="button"
        className={styles.menuButton}
        aria-label="Open navigation menu"
        onClick={onMenuOpen}
      >
        <Menu size={22} strokeWidth={2} />
      </button>
    </header>
  );
}