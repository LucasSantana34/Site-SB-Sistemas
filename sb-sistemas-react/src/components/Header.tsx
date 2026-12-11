import { useEffect, useRef, useState } from 'react';
import Brand from './Brand';
import { Icon } from './Icon';
import { navLinks, solutionsMenu } from '../data/content';
import { useOpenContact } from '../context/ContactDialogContext';
import { pageScrollProgress, useScrollFrame } from '../hooks/useScrollFrame';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SPY_IDS = ['inicio', 'desafios', 'processo', 'diferenciais', 'resultados', 'cases', 'tecnologias', 'faq'];

export default function Header() {
  const openContact = useOpenContact();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const dropBtn = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const active = useScrollSpy(SPY_IDS);

  useScrollFrame(() => {
    setScrolled(window.scrollY > 10);
    progress.current?.style.setProperty('--p', String(pageScrollProgress()));
  });

  // Fecha o submenu ao clicar fora do menu
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.menu')) setDropOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Esc fecha o submenu (e depois o menu móvel) e devolve o foco a quem o abriu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (dropOpen) {
        setDropOpen(false);
        dropBtn.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        burger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [dropOpen, menuOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setDropOpen(false);
  };

  return (
    <header className={`top${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="wrap bar">
        <Brand label="SB Sistemas — início" />
        <button
          ref={burger}
          className="burger"
          aria-expanded={menuOpen}
          aria-controls="mn"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
        <nav aria-label="Principal" className="nav">
        <ul className={`menu${menuOpen ? ' show' : ''}`} id="mn">
          <li
            className={dropOpen ? 'open' : undefined}
            onBlur={(e) => {
              // fecha quando o foco sai do submenu (Tab para fora)
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropOpen(false);
            }}
          >
            <button ref={dropBtn} aria-expanded={dropOpen} aria-controls="drop-solucoes" onClick={() => setDropOpen((o) => !o)}>
              Soluções <Icon name="down" size="sm" />
            </button>
            <div className="drop" id="drop-solucoes">
              {solutionsMenu.map((group) => (
                <div key={group.title} role="group" aria-labelledby={`grp-${group.title}`}>
                  <p className="group-title" id={`grp-${group.title}`}>{group.title}</p>
                  {group.links.map((l) => (
                    <a key={l.title} href={l.href} onClick={closeAll}>
                      <Icon name={l.icon} />
                      <span><b>{l.title}</b><small>{l.desc}</small></span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </li>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href.slice(1) ? 'active' : undefined} onClick={closeAll}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        </nav>
        <button className="btn p sm" onClick={openContact}>Entre em contato</button>
      </div>
      <div className="progress" aria-hidden="true"><span ref={progress} /></div>
    </header>
  );
}
