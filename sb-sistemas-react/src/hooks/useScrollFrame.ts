import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Executa `onFrame` no máximo uma vez por quadro durante rolagem e redimensionamento,
 * e uma vez logo ao montar.
 */
export function useScrollFrame(onFrame: () => void) {
  const cb = useRef(onFrame);
  useLayoutEffect(() => {
    cb.current = onFrame;
  });

  useEffect(() => {
    let ticking = false;
    let raf = 0;
    const run = () => {
      ticking = false;
      cb.current();
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(run);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', run);
    };
  }, []);
}

/** Progresso de rolagem da página inteira, de 0 a 1. */
export function pageScrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? window.scrollY / max : 0;
}
