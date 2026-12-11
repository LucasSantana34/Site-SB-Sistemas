import { useRef, type MouseEvent } from 'react';
import { faq } from '../data/content';
import { useOpenContact } from '../context/ContactDialogContext';
import { prefersReducedMotion } from '../lib/motion';

/** Pergunta com abertura e fechamento suaves (Web Animations API). */
function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const details = useRef<HTMLDetailsElement>(null);
  const answer = useRef<HTMLParagraphElement>(null);

  const onToggle = (e: MouseEvent) => {
    const d = details.current, c = answer.current;
    if (!d || !c || prefersReducedMotion || !c.animate) return;
    e.preventDefault();
    if (d.open) {
      const h = c.offsetHeight;
      c.animate(
        [{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0, marginBottom: '0px' }],
        { duration: 260, easing: 'ease-in' },
      ).onfinish = () => { d.open = false; };
    } else {
      d.open = true;
      const h = c.offsetHeight;
      c.animate(
        [{ height: '0px', opacity: 0, marginBottom: '0px' }, { height: `${h}px`, opacity: 1 }],
        { duration: 340, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
    }
  };

  return (
    <details ref={details} open={defaultOpen}>
      <summary onClick={onToggle}>{q}</summary>
      <p ref={answer}>{a}</p>
    </details>
  );
}

export default function Faq() {
  const openContact = useOpenContact();
  return (
    <section id="faq">
      <div className="wrap split faq">
        <div className="reveal" data-reveal="left">
          <p className="tag">Dúvidas frequentes</p>
          <h2>O que costumam nos perguntar</h2>
          <p className="lead">Não achou sua pergunta? Fale com a gente.</p>
          <button className="btn o" onClick={openContact}>Enviar uma pergunta</button>
        </div>
        <div className="acc reveal" data-reveal="right">
          {faq.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
        </div>
      </div>
    </section>
  );
}
