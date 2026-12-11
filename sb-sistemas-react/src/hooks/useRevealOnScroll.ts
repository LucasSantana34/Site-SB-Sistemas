import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Anima a entrada dos elementos `.reveal` quando aparecem na tela.
 * Irmãos ganham um pequeno atraso escalonado (0, 90 e 180 ms).
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          io.unobserve(en.target);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    els.forEach((el) => {
      const siblings = Array.from(el.parentElement?.children ?? []).filter((x) => x.classList.contains('reveal'));
      el.style.transitionDelay = `${(Math.max(0, siblings.indexOf(el)) % 3) * 90}ms`;
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
