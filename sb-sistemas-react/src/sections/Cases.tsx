import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { caseSegments, cases, type CaseSegment } from '../data/content';
import { prefersReducedMotion } from '../lib/motion';

type Filter = CaseSegment | 'todos';
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  ...caseSegments.map((s) => ({ value: s, label: s })),
];

const OUT_DURATION = 220;

export default function Cases() {
  const [pressed, setPressed] = useState<Filter>('todos'); // botão marcado
  const [shown, setShown] = useState<Filter>('todos'); // filtro aplicado à grade
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle');
  const [round, setRound] = useState(0); // remonta os cartões para reiniciar a animação de entrada
  const timer = useRef<number>(undefined);
  const [touched, setTouched] = useState(false); // só anuncia depois da primeira escolha

  useEffect(() => () => clearTimeout(timer.current), []);

  const applyFilter = (f: Filter) => {
    setPressed(f);
    setTouched(true);
    clearTimeout(timer.current);
    if (prefersReducedMotion) {
      setShown(f);
      return;
    }
    setPhase('out');
    timer.current = window.setTimeout(() => {
      setShown(f);
      setPhase('in');
      setRound((r) => r + 1);
    }, OUT_DURATION);
  };

  const visible = cases.filter((c) => shown === 'todos' || c.segment === shown);
  const count = cases.filter((c) => pressed === 'todos' || c.segment === pressed).length;
  const announcement = !touched
    ? ''
    : `${count} ${count === 1 ? 'projeto' : 'projetos'}${pressed === 'todos' ? '' : ` de ${pressed}`}`;

  return (
    <section id="cases" className="alt">
      <div className="wrap">
        <div className="head row reveal">
          <div>
            <p className="tag">Casos de impacto</p>
            <h2>Exemplos de projetos</h2>
            <p className="lead">Soluções que desenvolvemos para diferentes segmentos.</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar por segmento">
            {FILTERS.map((f) => (
              <button key={f.value} aria-pressed={pressed === f.value} onClick={() => applyFilter(f.value)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{announcement}</p>
        <div className="cases">
          {visible.map((c, i) => (
            <article
              key={`${c.title}-${round}`}
              className={`case spot${phase === 'out' ? ' out' : phase === 'in' ? ' in-anim' : ''}`}
              style={phase === 'in' ? ({ '--i': i } as CSSProperties) : undefined}
            >
              <div className="case-top"><span className="ib"><Icon name={c.icon} /></span><small>{c.segment}</small></div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
