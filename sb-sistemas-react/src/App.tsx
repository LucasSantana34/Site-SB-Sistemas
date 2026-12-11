import { Navigate, Route, Routes } from 'react-router';
import { IconSprite } from './components/Icon';
import Header from './components/Header';
import Footer from './components/Footer';
import ToTop from './components/ToTop';
import { ContactDialogProvider } from './context/ContactDialogContext';
import { usePointerEffects } from './hooks/usePointerEffects';
import Home from './pages/Home';

/** Layout comum a todas as páginas + rotas. */
export default function App() {
  usePointerEffects();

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
