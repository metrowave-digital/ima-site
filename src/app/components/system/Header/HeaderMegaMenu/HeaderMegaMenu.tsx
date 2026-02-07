'use client';

import Link from 'next/link';
import styles from './HeaderMegaMenu.module.css';

interface HeaderMegaMenuProps {
  label: string;
  items: { href: string; label: string }[];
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
      {/* Trigger */}
      <button
        type="button"
        className={styles.megaTrigger}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onFocus={onOpen}
        onBlur={(e) => {
          if (
            !e.currentTarget.parentElement?.contains(
              e.relatedTarget as Node
            )
          ) {
            onClose();
          }
        }}
      >
        {label}
      </button>

      {/* Menu */}
      {isOpen && (
        <div
          className={styles.megaMenu}
          role="menu"
          aria-label={`${label} menu`}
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