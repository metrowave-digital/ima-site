'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './MobileNav.module.css';
import { NAVIGATION, NavItem } from '../../config/navigationConfig';

/* Placeholder auth (swap later) */
function useAuth() {
  return {
    isMember: false,
  };
}

function isLinkItem(
  item: NavItem
): item is { label: string; href: string } {
  return typeof item.href === 'string';
}

export default function MobileNav() {
  const pathname = usePathname();
  const { isMember } = useAuth();

  /* ----------------------------------------------------
     Accordion state
     NOTE: component remounts on route change via `key`
  ---------------------------------------------------- */
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <nav
      key={pathname} /* ⬅ resets accordion on route change */
      className={styles.mobileNav}
      aria-label="Mobile navigation"
    >
      {NAVIGATION.map((item) =>
        item.children ? (
          <div
            key={item.label}
            className={`${styles.section} ${
              item.memberOnly && isMember
                ? styles.sectionMember
                : ''
            }`}
          >
            <button
              type="button"
              className={styles.sectionTrigger}
              aria-expanded={openSection === item.label}
              aria-controls={`section-${item.label}`}
              onClick={() =>
                setOpenSection(
                  openSection === item.label ? null : item.label
                )
              }
            >
              <span className={styles.sectionLabel}>
                {item.label}
              </span>

              {/* CSS chevron (no icon) */}
              <span
                className={`${styles.chevron} ${
                  openSection === item.label
                    ? styles.chevronOpen
                    : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={`section-${item.label}`}
              className={`${styles.sectionItems} ${
                openSection === item.label
                  ? styles.sectionItemsOpen
                  : ''
              }`}
            >
              <div className={styles.sectionItemsInner}>
                {item.children
                  .filter(isLinkItem)
                  .map((child) => {
                    const isActive =
                      pathname === child.href ||
                      pathname.startsWith(child.href + '/');

                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`${styles.navItem} ${
                          isActive ? styles.navItemActive : ''
                        }`}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
              </div>
            </div>
          </div>
        ) : (
          <Link
            key={item.label}
            href={item.href!}
            className={`${styles.navItem} ${
              pathname === item.href
                ? styles.navItemActive
                : ''
            }`}
          >
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}