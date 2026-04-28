// HeaderActions.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchHeaderActions, HeaderButton } from '@/services/headernav.api';
import styles from './HeaderActions.module.css';

export default function HeaderActions() {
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

  if (isLoading) {
    return <div className={styles.actions} aria-hidden="true" style={{ width: '150px' }} />;
  }

  if (buttons.length === 0) {
    return null; 
  }

  return (
    <div className={styles.actions} aria-label="Primary actions">
      {buttons.map((button) => {
        const variantClass = button.variant === 'primary' ? styles.primary : styles.outline;
        const targetProps = button.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};

        return (
          <Link
            key={button.id}
            href={button.url}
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