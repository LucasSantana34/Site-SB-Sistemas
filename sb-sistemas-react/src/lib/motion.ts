/** Preferências do usuário que controlam animações e efeitos de mouse. */
const media = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches;

export const prefersReducedMotion = media('(prefers-reduced-motion: reduce)');
export const hasFinePointer = media('(hover: hover) and (pointer: fine)');

/** Efeitos que dependem do mouse só rodam em desktop e sem redução de movimento. */
export const pointerEffectsEnabled = hasFinePointer && !prefersReducedMotion;
