// MobileActions.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchHeaderActions, HeaderButton } from '@/services/headernav.api';
import styles from './MobileActions.module.css';

interface MobileActionsProps {
  onClose: () => void;
}

export default function MobileActions({ onClose }: MobileActionsProps) {
  const [buttons, setButtons] = useState<HeaderButton[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadActions() {
      setIsLoading(true);
      const fetchedButtons = await fetchHeaderActions('ima');
      setButtons(fetchedButtons);
      setIsLoading(false);
    }
    loadActions();
  }, []);

  if (isLoading || buttons.length === 0) return null;

  return (
    <div className={styles.actions} aria-label="Mobile actions">
      {buttons.map((button) => {
        const variantClass = button.variant === 'primary' ? styles.primary : styles.outline;
        const targetProps = button.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};

        return (
          <Link
            key={button.id}
            href={button.url}
            onClick={onClose}
            className={`${styles.btn} ${variantClass}`}
            aria-label={button.label}
            {...targetProps}
          >
            {button.label}
          </Link>
        );
      })}
    </div>
  );
}