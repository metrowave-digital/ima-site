// src/app/components/system/Footer/Footer.tsx
'use client';

import { useEffect, useState } from 'react';
import { fetchFooterData, FooterData } from '@/services/footernav.api';

import { FooterBrand } from './FooterBrand/FooterBrand';
import { FooterNav } from './FooterNav/FooterNav';
import { FooterCTA } from './FooterCTA/FooterCTA';
import { FooterLegal } from './FooterLegal/FooterLegal';
import { MobileFooter } from '../Mobile/MobileFooter/MobileFooter';

import styles from './Footer.module.css';

export default function Footer() {
  const [data, setData] = useState<FooterData | null>(null);

  useEffect(() => {
    async function loadFooter() {
      const footerData = await fetchFooterData('ima');
      setData(footerData);
    }
    loadFooter();
  }, []);

  if (!data) {
    return <footer className={styles.loadingSkeleton} aria-hidden="true" />;
  }

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Desktop Footer */}
      <div className={styles.desktop}>
        <div className={styles.container}>
          <div className={styles.top}>
            <FooterBrand socialLinks={data.socialLinks} />
            <FooterNav columns={data.columns} />
            <FooterCTA />
          </div>
          <div className={styles.bottom}>
            <FooterLegal links={data.bottomLegalLinks} />
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <div className={styles.mobile}>
        <MobileFooter data={data} />
      </div>
    </footer>
  );
}