'use client';

import Link from 'next/link';
import styles from './MobileActions.module.css';
import { getActiveCampaign } from '../../config/campaignContext';

/**
 * Placeholder auth hook.
 * Replace when Auth0 is wired.
 */
function useAuth() {
  return {
    isAuthenticated: false,
  };
}

export default function MobileActions() {
  const { isAuthenticated } = useAuth();
  const campaign = getActiveCampaign();

  /* ----------------------------------------------------
     Membership CTA resolution
  ---------------------------------------------------- */
  const memberHref = isAuthenticated
    ? '/member/dashboard'
    : '/membership';

  const memberLabel = isAuthenticated
    ? 'Dashboard'
    : 'Membership';

  /* ----------------------------------------------------
     Guard campaign (system safety)
  ---------------------------------------------------- */
  if (!campaign || !campaign.cta) {
    return null;
  }

  return (
    <div
      className={styles.actions}
      aria-label="Primary actions"
    >
      {/* Primary Campaign CTA */}
      <Link
        href={campaign.cta.href}
        className={styles.primaryAction}
        aria-label={campaign.cta.label}
      >
        {campaign.cta.label}
      </Link>

      {/* Membership / Dashboard */}
      <Link
        href={memberHref}
        className={styles.secondaryAction}
        aria-label={memberLabel}
      >
        {memberLabel}
      </Link>
    </div>
  );
}