import { useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../components/Icon';
import { differentials } from '../data/content';

/** Abas de diferenciais: o painel só troca por ação de quem lê (clique ou setas). */
export default function Differentials() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = differentials.length;

  const choose = (i: number, focus = false) => {
    setSelected(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    choose((i + step + count) % count, true);
  };

  return (
    <section className="dark" id="diferenciais">
      <div className="wrap split">
        <div className="reveal">
          <p className="tag">Por que a SB Sistemas</p>
          <h2>Como apoiamos a sua operação</h2>
          <p className="lead">Escolha um tema para ver como trabalhamos.</p>
          <div role="tablist" aria-label="Diferenciais">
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
        <div className="panels reveal spot">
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
