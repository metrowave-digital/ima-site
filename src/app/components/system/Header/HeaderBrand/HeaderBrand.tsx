'use client';

import Image from 'next/image';
import Link from 'next/link';
import styles from './HeaderBrand.module.css';
import { getActiveCampaign } from '../../config/campaignContext';

type HeaderBrandProps = {
  /**
   * Controls whether the descriptor line is shown.
   * Use sparingly — desktop only, never forced.
   */
  showDescriptor?: boolean;
};

export default function HeaderBrand({
  showDescriptor = false,
}: HeaderBrandProps) {
  const campaign = getActiveCampaign();
  const descriptor = campaign.descriptor;

  return (
    <div className={styles.brand}>
      <Link
        href="/"
        className={styles.brandLink}
        aria-label="Intercultural Media Alliance home"
      >
        {/* Logo — always primary, never altered */}
        <div className={styles.logoWrap}>
          <Image
            src="/ima-logo.svg"
            alt="Intercultural Media Alliance"
            width={240}
            height={60}
            priority
          />
        </div>

        {/* Campaign-aware institutional descriptor */}
        {showDescriptor && (
          <span className={styles.descriptor}>
            {descriptor}
          </span>
        )}
      </Link>
    </div>
  );
}