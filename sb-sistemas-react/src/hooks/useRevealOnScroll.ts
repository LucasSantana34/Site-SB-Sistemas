import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Entrada das partes de cada seção: elementos `.reveal` sobem e aparecem quando chegam à tela,
 * uma vez só. Irmãos entram em sequência (passo de --stagger, até 8 passos).
 * Sem IntersectionObserver ou com movimento reduzido, tudo aparece de imediato.
 * O estado inicial escondido só vale com a classe .js no <html>, então sem script nada some.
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
      el.style.setProperty('--ordem', String(Math.min(8, Math.max(0, siblings.indexOf(el)))));
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
