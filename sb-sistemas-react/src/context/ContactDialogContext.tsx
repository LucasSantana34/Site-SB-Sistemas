import { createContext, useCallback, useContext, useRef, type ReactNode } from 'react';
import ContactDialog, { type ContactDialogHandle } from '../components/ContactDialog';

const ContactDialogContext = createContext<(() => void) | null>(null);

/** Disponibiliza a janela de contato para qualquer botão do site. */
export function ContactDialogProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<ContactDialogHandle>(null);
  const open = useCallback(() => dialog.current?.open(), []);

  return (
    <ContactDialogContext.Provider value={open}>
      {children}
      <ContactDialog ref={dialog} />
    </ContactDialogContext.Provider>
  );
}

export function useOpenContact() {
  const open = useContext(ContactDialogContext);
  if (!open) throw new Error('useOpenContact precisa estar dentro de <ContactDialogProvider>');
  return open;
}
