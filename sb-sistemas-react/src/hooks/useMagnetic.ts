import { useEffect, useRef } from 'react';
import { pointerEffectsEnabled } from '../lib/motion';

/** Botão "magnético": desloca-se levemente na direção do cursor. */
export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const b = ref.current;
    if (!b || !pointerEffectsEnabled) return;
    const move = (e: PointerEvent) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      b.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
    };
    const leave = () => {
      b.style.setProperty('--tx', '0px');
      b.style.setProperty('--ty', '0px');
    };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerleave', leave);
    return () => {
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerleave', leave);
    };
  }, []);

  return ref;
}
