import { Navigate, Route, Routes, useLocation } from 'react-router';
import { IconSprite } from './components/Icon';
import Header from './components/Header';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import { ContactDialogProvider } from './context/ContactDialogContext';
import { usePointerEffects } from './hooks/usePointerEffects';
import Home from './pages/Home';
import Inicio from './pages/Inicio';

/** Layout comum a todas as páginas + rotas. */
export default function App() {
  usePointerEffects();

  const { pathname } = useLocation();
  // Redesenho em construção: /novo tem cabeçalho e rodapé próprios
  if (pathname === '/novo') {
    return (
      <ContactDialogProvider>
        <IconSprite />
        <Inicio />
      </ContactDialogProvider>
    );
  }

  return (
    <ContactDialogProvider>
      <IconSprite />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <Routes>
        {/* A página inicial é carregada junto; páginas novas entram com lazyPage() (src/lib/lazyPage.tsx). */}
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <ToTop />
    </ContactDialogProvider>
  );
}
