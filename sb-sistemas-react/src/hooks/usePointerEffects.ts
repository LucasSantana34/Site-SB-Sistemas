import { useEffect } from 'react';
import { pointerEffectsEnabled } from '../lib/motion';

/**
 * Holofote que segue o mouse nos elementos `.spot` (apenas desktop),
 * por delegação de eventos.
 */
export function usePointerEffects() {
  useEffect(() => {
    if (!pointerEffectsEnabled) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove);
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}
