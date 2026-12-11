import { faixa } from '../data/pagina';
import styles from './Faixa.module.css';

/** Assinatura de movimento: uma linha de texto enorme atravessando a largura. */
export default function Faixa() {
  return (
    <div className={styles.faixa}>
      {/* em tela larga a frase corre; em tela estreita ela fica parada, dentro das margens */}
      <p className={styles.fixa}>{faixa}</p>
      <div className={styles.trilho} aria-hidden="true">
        {[0, 1].map((k) => (
          <span key={k} className={styles.texto}>{faixa} —&nbsp;</span>
        ))}
      </div>
    </div>
  );
}
