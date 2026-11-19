'use client';

import { useEffect } from 'react';

/**
 * Tracks how focus last moved and exposes it as `data-nm-focus` on <html>:
 * `keyboard` after Tab / Shift+Tab, `pointer` after a mouse, pen or touch press.
 *
 * Text fields always match `:focus-visible`, even on click, so CSS alone cannot tell a
 * keyboard-focused field from one the user clicked into. The v2 theme uses this attribute to show
 * the focus ring on input fields only during keyboard navigation (see `.nm-input__container`
 * in namirial-theme-v2.css); every other control relies on native `:focus-visible`.
 */
export function FocusModality() {
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') root.dataset.nmFocus = 'keyboard';
    };
    const onPointerDown = () => {
      root.dataset.nmFocus = 'pointer';
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  return null;
}
