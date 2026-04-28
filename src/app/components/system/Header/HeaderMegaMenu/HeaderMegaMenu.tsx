// HeaderMegaMenu.tsx
'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import styles from './HeaderMegaMenu.module.css';

interface MegaMenuItem {
  href: string;
  label: string;
}

interface HeaderMegaMenuProps {
  label: string;
  items: MegaMenuItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export default function HeaderMegaMenu({
  label,
  items,
  isOpen,
  onOpen,
  onClose,
}: HeaderMegaMenuProps) {
  return (
    <div
      className={styles.megaWrapper}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={styles.megaTrigger}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onFocus={onOpen}
        onBlur={(e) => {
          if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
            onClose();
          }
        }}
      >
        {label}
        <ChevronDown size={12} className={styles.chevron} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className={`${styles.megaMenu} glassCard`} /* Injects global glassCard utility */
          role="menu"
          aria-label={`${label} submenu`}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              className={styles.megaItem}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}