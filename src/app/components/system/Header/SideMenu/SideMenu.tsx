// SideMenu.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import styles from './SideMenu.module.css';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_DATA = [
  {
    category: "Governance & Accountability",
    links: [
      { label: "Bylaws", href: "/governance/bylaws" },
      { label: "Financials / Annual Reports", href: "/reports" },
      { label: "Policies", href: "/policies" },
      { label: "501(c)(3) Status", href: "/status" }
    ]
  },
  {
    category: "Partners & Cities",
    links: [
      { label: "Strategic Partners", href: "/partners" },
      { label: "City Partnerships", href: "/cities" },
      { label: "Expansion Locations", href: "/locations" }
    ]
  },
  {
    category: "Museum & Archive",
    links: [
      { label: "Museum of Multicultural Media & Storytelling", href: "/museum" },
      { label: "Collections", href: "/collections" },
      { label: "Digital Archive", href: "/archive" },
      { label: "Exhibitions", href: "/exhibitions" }
    ]
  },
  {
    category: "Education",
    links: [
      { label: "IMA Academy for Media Arts", href: "/education/academy" },
      { label: "Courses & LMS", href: "/education/courses" },
      { label: "Workshops", href: "/education/workshops" },
      { label: "School Partnerships", href: "/education/schools" }
    ]
  }
];

export default function SideMenu({ isOpen, onClose }: SideMenuProps) {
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
      <nav 
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''} glassDrawer`}
        role="dialog"
        aria-modal="true"
        aria-label="Sub-navigation menu"
      >
        <div className={styles.header}>
          <span className={styles.title}>Menu</span>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>
        
        <div className={styles.content}>
          {MENU_DATA.map((section, idx) => (
            <div key={idx} className={styles.menuSection}>
              <span className={styles.sectionTitle}>{section.category}</span>
              <div className={styles.linkList}>
                {section.links.map(link => (
                  <Link 
                    key={link.label} 
                    href={link.href} 
                    className={styles.subLink}
                    onClick={onClose}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}