import { Navigate, Route, Routes } from 'react-router';
import { IconSprite } from './components/Icon';
import { ContactDialogProvider } from './context/ContactDialogContext';
import Inicio from './pages/Inicio';

/** Provedores comuns + rotas. Cada página traz o próprio cabeçalho e rodapé. */
export default function App() {
  return (
    <ContactDialogProvider>
      <IconSprite />
      <Routes>
        {/* A página inicial é carregada junto; páginas novas entram com lazyPage() (src/lib/lazyPage.tsx). */}
        <Route path="/" element={<Inicio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ContactDialogProvider>
  );
}
