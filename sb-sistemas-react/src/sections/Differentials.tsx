import { useEffect, useRef, useState, type AnimationEvent, type KeyboardEvent } from 'react';
import { Icon } from '../components/Icon';
import { differentials } from '../data/content';

/**
 * Abas com avanço automático: a barra de cada aba anima (CSS `tabprog`) e,
 * ao terminar, passa para a próxima. Qualquer interação do usuário desliga o modo automático.
 */
export default function Differentials() {
  const [selected, setSelected] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(() => 'IntersectionObserver' in window);
  const tablist = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = differentials.length;

  // Só avança enquanto a lista de abas está visível
  useEffect(() => {
    const el = tablist.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([en]) => setPaused(!en.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const choose = (i: number, focus = false) => {
    setAuto(false);
    setSelected(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    choose((i + step + count) % count, true);
  };

  const onAnimationEnd = (e: AnimationEvent) => {
    if (e.animationName !== 'tabprog' || !auto) return;
    setSelected((i) => (i + 1) % count);
  };

  const listClass = [auto && 'auto', paused && 'paused'].filter(Boolean).join(' ') || undefined;

  return (
    <section className="dark" id="diferenciais">
      <div className="wrap split">
        <div className="reveal" data-reveal="left">
          <p className="tag">Por que a SB Sistemas</p>
          <h2>Como apoiamos a sua operação</h2>
          <p className="lead">Escolha um tema para ver como trabalhamos.</p>
          <div role="tablist" aria-label="Diferenciais" className={listClass} ref={tablist} onAnimationEnd={onAnimationEnd}>
            {differentials.map((d, i) => (
              <button
                key={d.tab}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`t${i}`}
                aria-selected={i === selected}
                aria-controls={`p${i}`}
                tabIndex={i === selected ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{d.tab}
              </button>
            ))}
          </div>
        </div>
        <div className="panels reveal spot" data-reveal="right">
          {differentials.map((d, i) => (
            <div key={d.tab} className={`panel${i === selected ? ' on' : ''}`} id={`p${i}`} role="tabpanel" aria-labelledby={`t${i}`}>
              <span className="ib lg"><Icon name={d.icon} /></span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
