// MobileNav.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { fetchHeaderNav, NavItem } from '@/services/headernav.api';
import styles from './MobileNav.module.css';

interface MobileNavProps {
  onClose: () => void;
}

export default function MobileNav({ onClose }: MobileNavProps) {
  const [items, setItems] = useState<NavItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openAccordions, setOpenAccordions] = useState<string[]>([]);

  useEffect(() => {
    async function loadNav() {
      setIsLoading(true);
      const fetchedItems = await fetchHeaderNav('ima');
      setItems(fetchedItems);
      setIsLoading(false);
    }
    loadNav();
  }, []);

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  if (isLoading) {
    return <div className={styles.loadingSkeleton} />;
  }

  return (
    <nav className={styles.nav} aria-label="Mobile Primary Navigation">
      {items.map((item) => {
        const hasChildren = item.type === 'dropdown' && item.children && item.children.length > 0;
        const isOpen = openAccordions.includes(item.id);

        if (hasChildren) {
          return (
            <div key={item.id} className={styles.accordionItem}>
              <button 
                className={styles.accordionHeader} 
                onClick={() => toggleAccordion(item.id)}
                aria-expanded={isOpen}
              >
                {item.label}
                <ChevronDown 
                  size={20} 
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`} 
                />
              </button>
              
              <div className={`${styles.accordionContent} ${isOpen ? styles.contentOpen : ''}`}>
                <div className={styles.childLinks}>
                  {item.children!.map((child) => (
                    <Link
                      key={child.url}
                      href={child.url || '#'}
                      className={styles.childLink}
                      onClick={onClose}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        }

        const targetProps = item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};

        return (
          <Link 
            key={item.id} 
            href={item.url || '#'} 
            className={styles.navLink}
            onClick={onClose}
            {...targetProps}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}