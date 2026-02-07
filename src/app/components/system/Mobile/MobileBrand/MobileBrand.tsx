'use client';

import Image from 'next/image';
import Link from 'next/link';
import styles from './MobileBrand.module.css';
import { getActiveCampaign } from '../../config/campaignContext';

type MobileBrandProps = {
  showDescriptor?: boolean;
};

export default function MobileBrand({
  showDescriptor = false,
}: MobileBrandProps) {
  const campaign = getActiveCampaign();

  return (
    <div className={styles.brand}>
      <Link
        href="/"
        className={styles.brandLink}
        aria-label="Intercultural Media Alliance home"
      >
        <Image
          src="/ima-logo.svg"
          alt="Intercultural Media Alliance"
          width={180}
          height={44}
          priority
        />
      </Link>

      {showDescriptor && (
        <span className={styles.descriptor}>
          {campaign.descriptor}
        </span>
      )}
    </div>
  );
}