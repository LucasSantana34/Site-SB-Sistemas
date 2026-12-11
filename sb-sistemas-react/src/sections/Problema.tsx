import { problema } from '../data/pagina';
import { fotos } from '../data/fotos';
import styles from './Problema.module.css';

/** Mosaico: nenhum bloco vizinho guarda o mesmo tipo de coisa (título, número, foto, lista, frase). */
export default function Problema() {
  const f = fotos.expedicao;
  const [f1, f2, f3, f4] = problema.frases;
  return (
    <section id="problema" className={`board ${styles.mosaico}`} aria-labelledby="titulo-problema">
      <div className={`tile tile-navy reveal ${styles.titulo}`}>
        <h2 id="titulo-problema">{problema.titulo}</h2>
      </div>
      <div className={`tile reveal ${styles.numero}`}>
        <p className={styles.fig}>{problema.numero}</p>
        <p className={styles.legenda}>{problema.numeroLegenda}</p>
      </div>
      <p className={`tile reveal ${styles.frase} ${styles.f1}`}>{f1}</p>
      <figure className={`tile tile-media reveal ${styles.foto}`}>
        <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 64em) 100vw, 50vw" width={f.width} height={f.height} alt={f.alt} loading="lazy" decoding="async" />
      </figure>
      <div className={`tile reveal ${styles.lista}`}>
        <h3>{problema.sinaisTitulo}</h3>
        <ul>{problema.sinais.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
      <p className={`tile reveal ${styles.frase} ${styles.f2}`}>{f2}</p>
      <p className={`tile reveal ${styles.frase} ${styles.f3}`}>{f3}</p>
      <p className={`tile reveal ${styles.frase} ${styles.f4}`}>{f4}</p>
    </section>
  );
}
