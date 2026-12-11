import { useEffect, useRef, type CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { heroPoints } from '../data/content';
import { useOpenContact } from '../context/ContactDialogContext';
import { useMagnetic } from '../hooks/useMagnetic';
import { pointerEffectsEnabled } from '../lib/motion';

const TITLE = 'Integre seus sistemas';
const TITLE_HL = 'sem parar a operação';

/** Quebra o texto em palavras animadas uma a uma (via --i no CSS). */
function words(text: string, offset: number) {
  return text.split(' ').flatMap((w, i) => [
    i > 0 ? ' ' : null,
    <span key={w + i} className="w" style={{ '--i': offset + i } as CSSProperties}>{w}</span>,
  ]);
}

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Hero() {
  const openContact = useOpenContact();
  const cta = useMagnetic<HTMLButtonElement>();
  const hero = useRef<HTMLDivElement>(null);
  const mock = useRef<HTMLDivElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);

  // Painel 3D, cartões em paralaxe e brilho seguindo o cursor
  useEffect(() => {
    const h = hero.current, m = mock.current, a = s1.current, b = s2.current;
    if (!h || !m || !a || !b || !pointerEffectsEnabled) return;
    const move = (e: PointerEvent) => {
      const r = h.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      h.style.setProperty('--gx', `${e.clientX - r.left}px`);
      h.style.setProperty('--gy', `${e.clientY - r.top}px`);
      m.style.setProperty('--ry', `${-8 + x * 12}deg`);
      m.style.setProperty('--rx', `${4 - y * 10}deg`);
      a.style.setProperty('--px', `${x * -22}px`);
      a.style.setProperty('--py', `${y * -16}px`);
      b.style.setProperty('--px', `${x * 18}px`);
      b.style.setProperty('--py', `${y * 14}px`);
    };
    const leave = () => {
      m.style.removeProperty('--ry');
      m.style.removeProperty('--rx');
      [a, b].forEach((s) => {
        s.style.setProperty('--px', '0px');
        s.style.setProperty('--py', '0px');
      });
    };
    h.addEventListener('pointermove', move);
    h.addEventListener('pointerleave', leave);
    return () => {
      h.removeEventListener('pointermove', move);
      h.removeEventListener('pointerleave', leave);
    };
  }, []);

  const titleWords = TITLE.split(' ').length;

  return (
    <div className="hero" id="inicio" ref={hero}>
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow intro" style={delay(0)}><span className="dot" />Sistemas e softwares integrados</p>
          <h1 aria-label={`${TITLE} ${TITLE_HL}`}>
            {words(TITLE, 0)} <span className="hl">{words(TITLE_HL, titleWords)}</span>
          </h1>
          <p className="sub intro" style={delay(500)}>
            Criamos e conectamos softwares para que estoque, produção, vendas e financeiro usem a mesma informação, em tempo real e sem retrabalho.
          </p>
          <div className="btns intro" style={delay(650)}>
            <button ref={cta} className="btn p lg" onClick={openContact}>Fale com um especialista <Icon name="arrow" /></button>
            <a className="btn g lg" href="#cases">Veja nossos cases</a>
          </div>
          <ul className="hero-points intro" style={delay(800)}>
            {heroPoints.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
          </ul>
        </div>

        <div className="visual intro-r" role="img" aria-label="Ilustração de um painel de gestão integrado">
          <div className="mock" ref={mock}>
            <div className="mock-bar"><i /><i /><i /><span>painel.sbsistemas</span></div>
            <div className="mock-body">
              <aside className="mock-side"><b /><span className="on" /><span /><span /><span /></aside>
              <div className="mock-main">
                <div className="kpis">
                  <div><small>Estoque <i className="live" /></small><strong>Sincronizado</strong><em className="up">tempo real</em></div>
                  <div><small>Pedidos</small><strong>Integrados</strong><em className="up">sem redigitação</em></div>
                </div>
                <div className="chart">
                  <svg viewBox="0 0 300 110" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gr" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#F26B4A" stopOpacity=".35" />
                        <stop offset="1" stopColor="#F26B4A" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 90 C30 80 50 85 75 70 S120 50 150 55 S200 30 225 35 S270 15 300 10 V110 H0Z" fill="url(#gr)" />
                    <path d="M0 90 C30 80 50 85 75 70 S120 50 150 55 S200 30 225 35 S270 15 300 10" fill="none" stroke="#F26B4A" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="rows"><span /><span /><span /></div>
                <div className="sync" aria-hidden="true"><i /><span>Sincronizando setores…</span></div>
              </div>
            </div>
          </div>
          <div className="stat s1" ref={s1}>
            <span className="stat-ic"><Icon name="code" /></span>
            <div><b>Sob medida</b><span>para o seu processo</span></div>
          </div>
          <div className="stat s2" ref={s2}>
            <span className="stat-ic"><Icon name="plug" /></span>
            <div><b>Integrado</b><span>um dado, vários setores</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
