import { faq } from '../data/content';
import { useOpenContact } from '../context/ContactDialogContext';

/** Pergunta; a abertura suave é feita só em CSS (::details-content). */
function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  );
}

export default function Faq() {
  const openContact = useOpenContact();
  return (
    <section id="faq">
      <div className="wrap split faq">
        <div className="reveal">
          <p className="tag">Dúvidas frequentes</p>
          <h2>O que costumam nos perguntar</h2>
          <p className="lead">Não achou sua pergunta? Fale com a gente.</p>
          <button className="btn o" onClick={openContact}>Enviar uma pergunta</button>
        </div>
        <div className="acc reveal">
          {faq.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />)}
        </div>
      </div>
    </section>
  );
}
