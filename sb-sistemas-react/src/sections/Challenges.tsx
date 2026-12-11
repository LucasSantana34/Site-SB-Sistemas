import { Icon } from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { challenges } from '../data/content';

export default function Challenges() {
  return (
    <section id="desafios">
      <div className="wrap">
        <SectionHead
          tag="O desafio"
          title="Informação espalhada custa tempo e dinheiro"
          lead="Planilhas soltas, sistemas que não se falam e processos manuais travam o crescimento. Resolvemos isso na origem."
        />
        <div className="grid3">
          {challenges.map((c) => (
            <div key={c.title} className="card reveal spot">
              <span className="ib"><Icon name={c.icon} /></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
