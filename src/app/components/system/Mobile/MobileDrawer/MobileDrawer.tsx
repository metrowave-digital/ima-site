'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import styles from './MobileDrawer.module.css';

type DrawerPosition = 'bottom' | 'right';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;

  /** Drawer position variant */
  position?: DrawerPosition;

  /**
   * Enable swipe-to-close for iOS-style interactions.
   * Recommended only for position="bottom".
   */
  enableSwipeToClose?: boolean;

  /**
   * Auto-close when route changes (mobile nav best practice).
   */
  closeOnRouteChange?: boolean;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export default function MobileDrawer({
  open,
  onClose,
  title,
  children,
  position = 'bottom',
  enableSwipeToClose = true,
  closeOnRouteChange = true,
}: MobileDrawerProps) {
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Swipe handling
  const [dragY, setDragY] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number | null>(null);

  const isBottom = position === 'bottom';
  const swipeEnabled = enableSwipeToClose && isBottom;

  const titleId = title ? 'mobile-drawer-title' : undefined;

  const drawerClassName = useMemo(() => {
    const base = styles.drawer;
    const variant = isBottom ? styles.drawerBottom : styles.drawerRight;
    return `${base} ${variant}`;
  }, [isBottom]);

  /* -------------------------------------------
     Body scroll lock
  ------------------------------------------- */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [open]);

  /* -------------------------------------------
     Route-change auto close
  ------------------------------------------- */
  useEffect(() => {
    if (!open) return;
    if (!closeOnRouteChange) return;
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* -------------------------------------------
     ESC closes drawer
  ------------------------------------------- */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  /* -------------------------------------------
     Focus trap + restore focus
  ------------------------------------------- */
  useEffect(() => {
    if (!open) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      if (!drawerRef.current) return;

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) return;
    previouslyFocusedRef.current?.focus?.();
    previouslyFocusedRef.current = null;
  }, [open]);

  /* -------------------------------------------
     Swipe-down to close (bottom drawer only)
  ------------------------------------------- */
  function onTouchStart(e: React.TouchEvent) {
    if (!swipeEnabled) return;
    if (!contentRef.current) return;
    if (contentRef.current.scrollTop > 0) return;

    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    setDragY(0);
  }

  function onTouchMove(e: React.TouchEvent) {
    if (!swipeEnabled) return;
    if (touchStartY.current == null) return;
    if (!contentRef.current) return;
    if (contentRef.current.scrollTop > 0) return;

    const currentY = e.touches[0].clientY;
    const delta = currentY - touchStartY.current;
    if (delta <= 0) return;

    setDragY(Math.min(delta, 180));
  }

  function onTouchEnd() {
    if (!swipeEnabled) return;
    if (touchStartY.current == null) return;

    const time = touchStartTime.current ? Date.now() - touchStartTime.current : 9999;
    const shouldClose = dragY > 90 || (dragY > 55 && time < 220);

    touchStartY.current = null;
    touchStartTime.current = null;

    if (shouldClose) {
      onClose();
      setDragY(0);
      return;
    }

    setDragY(0);
  }

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        className={styles.backdrop}
        aria-hidden="true"
        tabIndex={-1}
        onClick={onClose}
      />

      {isBottom && <div className={styles.dragHandle} aria-hidden="true" />}

      <div
        ref={drawerRef}
        className={drawerClassName}
        style={
          swipeEnabled && dragY > 0
            ? { transform: `translateY(${dragY}px)`, transition: 'none' }
            : undefined
        }
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className={styles.header}>
          {title ? (
            <span id={titleId} className={styles.title}>
              {title}
            </span>
          ) : (
            <span aria-hidden="true" />
          )}

          <button
            ref={closeBtnRef}
            className={styles.closeButton}
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={22} strokeWidth={2} />
          </button>
        </div>

        <div ref={contentRef} className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
}