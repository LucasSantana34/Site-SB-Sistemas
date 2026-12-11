import { useEffect } from 'react';
import { pointerEffectsEnabled, prefersReducedMotion } from '../lib/motion';

/**
 * Efeitos globais por delegação de eventos:
 * - ripple ao pressionar qualquer `.btn`;
 * - holofote que segue o mouse nos elementos `.spot` (apenas desktop).
 */
export function usePointerEffects() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const btn = (e.target as Element | null)?.closest<HTMLElement>('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.width = s.style.height = `${size}px`;
      s.style.left = `${e.clientX - r.left - size / 2}px`;
      s.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(s);
      setTimeout(() => s.remove(), 650);
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    document.addEventListener('pointerdown', onDown);
    if (pointerEffectsEnabled) document.addEventListener('pointermove', onMove);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
}
