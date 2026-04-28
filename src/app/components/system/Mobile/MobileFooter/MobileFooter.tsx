// src/app/components/system/Mobile/MobileFooter/MobileFooter.tsx
import { FooterData } from '@/services/footernav.api';
import { MobileFooterBrand } from './MobileFooterBrand';
import { MobileFooterCTA } from './MobileFooterCTA';
import { MobileLegal } from './MobileLegal';
import { MobileFooterNav } from './MobileFooterNav'; /* New component so mobile users can navigate */

import styles from './MobileFooter.module.css';

interface MobileFooterProps {
  data: FooterData;
}

export function MobileFooter({ data }: MobileFooterProps) {
  return (
    <div className={styles.wrapper}>
      <MobileFooterCTA />
      <MobileFooterNav columns={data.columns} />
      <MobileFooterBrand socialLinks={data.socialLinks} />
      <MobileLegal links={data.bottomLegalLinks} />
    </div>
  );
}