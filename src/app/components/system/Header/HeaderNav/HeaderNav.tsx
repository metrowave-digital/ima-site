'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './HeaderNav.module.css';
import { NAVIGATION, NavItem } from '../../config/navigationConfig';
import HeaderMegaMenu from '../HeaderMegaMenu/HeaderMegaMenu';

function isLinkItem(
  item: NavItem
): item is { label: string; href: string } {
  return typeof item.href === 'string';
}

export default function HeaderNav() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <nav className={styles.nav} aria-label="Primary navigation">
      {NAVIGATION.map((item) =>
        item.children ? (
          <HeaderMegaMenu
            key={item.label}
            label={item.label}
            items={item.children.filter(isLinkItem)}
            isOpen={open === item.label}
            onOpen={() => setOpen(item.label)}
            onClose={() => setOpen(null)}
          />
        ) : (
          <Link
            key={item.label}
            href={item.href!}
            className={styles.navLink}
          >
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}