'use client';

import Link from 'next/link';
import styles from './UtilityBar.module.css';
import { getActiveAnnouncement } from './useAnnouncement';

export default function UtilityBar() {
  const announcement = getActiveAnnouncement();

  return (
    <div
      className={styles.utilityBar}
      role="navigation"
      aria-label="Utility navigation"
    >
      <div className={styles.utilityInner}>
        {/* Left: Campaign Announcement */}
        <div className={styles.announcement}>
          {announcement &&
            (announcement.href ? (
              <Link
                href={announcement.href}
                className={styles.announcementLink}
              >
                {announcement.message}
              </Link>
            ) : (
              <span className={styles.announcementText}>
                {announcement.message}
              </span>
            ))}
        </div>

        {/* Right: Utility Links */}
        <div className={styles.utilityLinks}>
          <Link href="/press" className={styles.utilityLink}>
            Press
          </Link>
          <Link href="/careers" className={styles.utilityLink}>
            Careers
          </Link>
          <Link href="/contact" className={styles.utilityLink}>
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}