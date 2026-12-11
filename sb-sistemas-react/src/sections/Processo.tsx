import { useState } from 'react';
import { processo } from '../data/pagina';
import { fotos, type Foto } from '../data/fotos';
import styles from './Processo.module.css';

const FOTOS: Foto[] = [fotos.escritorio, fotos.cartao, fotos.perfuradora, fotos.embalagem];

/**
 * Acordeão horizontal: a ordem das etapas é dada pela cor, do azul mais escuro ao mais claro.
 * A etapa aberta ocupa ~58% da largura; as outras viram faixas estreitas com o nome na vertical.
 */
export default function Processo() {
  const [aberta, setAberta] = useState(0);
  return (
    <section id="processo" className={`board ${styles.secao}`} aria-labelledby="titulo-processo">
      <div className={`tile reveal ${styles.intro}`}>
        <h2 id="titulo-processo">{processo.titulo}</h2>
      </div>
      <p className={`tile reveal ${styles.apoio}`}>{processo.apoio}</p>
      <ol className={`reveal ${styles.etapas}`}>
        {processo.etapas.map((e, i) => {
          const open = i === aberta;
          const f = FOTOS[i];
          return (
            <li key={e.nome} className={styles.etapa} data-tom={i} data-aberta={open || undefined}>
              <h3 className={styles.nome}>
                <button
                  aria-expanded={open}
                  aria-controls={`etapa-${i}`}
                  onClick={() => setAberta(i)}
                >
                  {e.nome}
                </button>
              </h3>
              <div id={`etapa-${i}`} className={styles.corpo} hidden={!open}>
                <p>{e.texto}</p>
                <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 56.25em) 100vw, 30vw" width={f.width} height={f.height} alt={f.alt} loading="lazy" decoding="async" />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
