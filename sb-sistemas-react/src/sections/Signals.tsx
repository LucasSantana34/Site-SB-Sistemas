import SectionHead from '../components/SectionHead';
import { signals } from '../data/content';

export default function Signals() {
  return (
    <section className="tight">
      <div className="wrap">
        <SectionHead
          tag="Quando faz sentido"
          title="Sinais de que é hora de integrar"
          lead="Se você se reconhece em algum destes pontos, vale uma conversa."
        />
        <ul className="list">
          {signals.map((s, i) => (
            <li key={s.title} className="reveal spot">
              <b>{String(i + 1).padStart(2, '0')}</b>
              <div><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
