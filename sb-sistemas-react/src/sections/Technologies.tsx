import { Icon } from '../components/Icon';
import SectionHead from '../components/SectionHead';
import { technologies } from '../data/content';

export default function Technologies() {
  return (
    <section className="dark" id="tecnologias">
      <div className="wrap">
        <SectionHead
          tag="Tecnologias"
          title="Ferramentas que usamos"
          lead="Tecnologias atuais e consolidadas, escolhidas conforme a necessidade de cada projeto."
        />
        <div className="chips">
          {technologies.map((t) => (
            <div key={t.title} className="chip reveal spot">
              <Icon name={t.icon} />
              <div><h3>{t.title}</h3><p>{t.text}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
