import { useEffect, useRef, useState } from 'react';
import Marca from './Marca';
import { nav } from '../data/pagina';
import { useOpenContact } from '../context/ContactDialogContext';
import { useScrollSpy } from '../hooks/useScrollSpy';
import styles from './Cabecalho.module.css';

const SPY_IDS = ['inicio', ...nav.map((l) => l.href.slice(1))];

/** Barra simples: marca, quatro links e uma ação. No celular, os links vão para um menu. */
export default function Cabecalho() {
  const openContact = useOpenContact();
  const [aberto, setAberto] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const ativo = useScrollSpy(SPY_IDS);

  // Esc fecha o menu móvel e devolve o foco ao botão
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      burger.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [aberto]);

  return (
    <header className={styles.barra}>
      <Marca label="SB Sistemas — início" />
      <button
        ref={burger}
        className={styles.burger}
        aria-expanded={aberto}
        aria-controls="menu-principal"
        onClick={() => setAberto((o) => !o)}
      >
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav aria-label="Principal" className={styles.nav}>
        <ul id="menu-principal" className={aberto ? `${styles.links} ${styles.aberto}` : styles.links}>
          {nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={ativo === l.href.slice(1) ? 'location' : undefined}
                onClick={() => setAberto(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <button className="button button-small" onClick={openContact}>Fale conosco</button>
    </header>
  );
}
