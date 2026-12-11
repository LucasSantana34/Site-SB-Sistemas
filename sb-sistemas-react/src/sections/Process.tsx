import { useRef, useState } from 'react';
import SectionHead from '../components/SectionHead';
import { steps } from '../data/content';
import { useScrollFrame } from '../hooks/useScrollFrame';

export default function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  // Quantas etapas já foram alcançadas (só muda de valor ao cruzar uma etapa)
  const [reached, setReached] = useState(0);

  // A linha do processo enche conforme a seção atravessa a tela
  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.5)));
    fill.current?.style.setProperty('--p', String(p));
    setReached(p > 0 ? steps.filter((_, i) => p >= (i / (steps.length - 1)) * 0.98).length : 0);
  });

  return (
    <section id="processo" className="alt">
      <div className="wrap">
        <SectionHead
          tag="Como trabalhamos"
          title="Do diagnóstico ao suporte, em etapas claras"
          lead="Um processo transparente para você acompanhar cada fase do projeto e testar antes de seguir."
        />
        <div className="steps-wrap" ref={wrap}>
          <div className="steps-line" aria-hidden="true"><i ref={fill} /></div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className={`step${i < reached ? ' on' : ''}`}>
                <span className="step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
