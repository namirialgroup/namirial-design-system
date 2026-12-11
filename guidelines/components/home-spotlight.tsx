'use client';

import { useEffect, useRef } from 'react';

// Share of the remaining distance covered each frame: lower values make the light trail further.
const EASE = 0.12;

/**
 * Soft spotlight that follows the cursor on the home page (v2 only, see app/(home)/page.tsx).
 * It writes the eased pointer position as --spot-x / --spot-y on the parent <main> (page glow) and
 * the raw position as --card-x / --card-y on every `.home-spot-card` (card highlight); the look
 * lives in global.css. Inactive on touch screens and with prefers-reduced-motion.
 */
export function HomeSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let started = false;

    const render = () => {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      host.style.setProperty('--spot-x', `${current.x}px`);
      host.style.setProperty('--spot-y', `${current.y}px`);
      const settled = Math.abs(target.x - current.x) < 0.5 && Math.abs(target.y - current.y) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (!started) {
        // First move: start from the pointer instead of sliding in from the corner.
        current.x = target.x;
        current.y = target.y;
        started = true;
      }
      host.dataset.spotlight = 'on';
      for (const card of host.querySelectorAll<HTMLElement>('.home-spot-card')) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
      }
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onLeave = () => {
      host.dataset.spotlight = 'off';
    };

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="home-spotlight" aria-hidden="true" />;
}
