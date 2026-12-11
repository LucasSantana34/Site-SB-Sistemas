import { faq } from '../data/pagina';
import styles from './Duvidas.module.css';

/** Uma faixa por pergunta, alternando dois tons; todas as respostas ficam à vista. */
export default function Duvidas() {
  return (
    <section id="duvidas" className={styles.secao} aria-labelledby="titulo-duvidas">
      <div className={styles.cabeca}>
        <h2 id="titulo-duvidas">Dúvidas</h2>
      </div>
      <dl className={styles.lista}>
        {faq.map((f) => (
          <div key={f.q} className={`reveal ${styles.faixa}`}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
