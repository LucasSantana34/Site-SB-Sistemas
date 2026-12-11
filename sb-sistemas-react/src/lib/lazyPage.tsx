import { lazy, Suspense, type ComponentType } from 'react';

/**
 * Carrega uma página só quando a rota é visitada, para não pesar na página inicial.
 * Uso: const Sobre = lazyPage(() => import('../pages/Sobre'));
 *      <Route path="/sobre" element={<Sobre />} />
 */
export function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  const Page = lazy(load);
  return function LazyPage() {
    return (
      <Suspense fallback={<main id="conteudo" tabIndex={-1} aria-busy="true" />}>
        <Page />
      </Suspense>
    );
  };
}
