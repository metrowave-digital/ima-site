// HeaderNav.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { fetchHeaderNav, NavItem } from '@/services/headernav.api';
import HeaderMegaMenu from '../HeaderMegaMenu/HeaderMegaMenu';
import styles from './HeaderNav.module.css';

export default function HeaderNav() {
  const [items, setItems] = useState<NavItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  useEffect(() => {
    async function loadNav() {
      setIsLoading(true);
      const fetchedItems = await fetchHeaderNav('ima');
      setItems(fetchedItems);
      setIsLoading(false);
    }
    loadNav();
  }, []);

  if (isLoading) {
    return <nav className={styles.nav} aria-hidden="true" style={{ width: '200px' }} />;
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <nav className={styles.nav} aria-label="Primary navigation">
      {items.map((item) => {
        if (item.type === 'dropdown' && item.children && item.children.length > 0) {
          return (
            <HeaderMegaMenu
              key={item.id}
              label={item.label}
              items={item.children.map(child => ({
                label: child.label,
                href: child.url
              }))}
              isOpen={openMenuId === item.id}
              onOpen={() => setOpenMenuId(item.id)}
              onClose={() => setOpenMenuId(null)}
            />
          );
        }

        const targetProps = item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};

        return (
          <Link 
            key={item.id} 
            href={item.url || '#'} 
            className={styles.navLink}
            {...targetProps}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}