'use client';

import Link from 'next/link';
import styles from './HeaderActions.module.css';
import { getActiveCampaign } from '../../config/campaignContext';

/**
 * Placeholder auth hook.
 * Replace with Auth0 / real auth when ready.
 */
function useAuth() {
  return {
    isAuthenticated: false,
    isMember: false,
  };
}

export default function HeaderActions() {
  const { isAuthenticated, isMember } = useAuth();

  const campaign = getActiveCampaign();
  const { label, href, variant } = campaign.cta;

  /**
   * Member-aware overrides
   * These respect institutional hierarchy:
   * - Campaign CTA always leads
   * - Membership access is secondary
   */
  const memberHref = isAuthenticated
    ? '/member/dashboard'
    : '/membership';

  const memberLabel = isAuthenticated
    ? 'Dashboard'
    : 'Membership';

  return (
    <div
      className={styles.actions}
      role="navigation"
      aria-label="Primary actions"
    >
      {/* Primary Campaign CTA */}
      <Link
        href={href}
        className={`${styles.actionBtn} ${
          variant === 'primary'
            ? styles.primary
            : styles.secondary
        }`}
        aria-label={label}
      >
        <span className={styles.label}>{label}</span>
        <span className={styles.icon} aria-hidden="true">
          →
        </span>
      </Link>

      {/* Membership / Member Access */}
      <Link
        href={memberHref}
        className={`${styles.actionBtn} ${styles.member}`}
        aria-label={memberLabel}
      >
        {memberLabel}
      </Link>
    </div>
  );
}