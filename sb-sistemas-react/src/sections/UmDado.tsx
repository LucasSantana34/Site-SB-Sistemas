import type { CSSProperties } from 'react';
import { umDado } from '../data/pagina';
import { fotos } from '../data/fotos';
import styles from './UmDado.module.css';

type Celula = { r: number; c: number; tipo: 'foto' | 'titulo' | 'fato' | 'acao'; fato?: number };

// 6 × 4 quadrados; os blocos de cor nunca encostam um no outro
const CORES: Record<string, Omit<Celula, 'r' | 'c'>> = {
  '0-0': { tipo: 'titulo' },
  '1-3': { tipo: 'fato', fato: 0 },
  '2-1': { tipo: 'fato', fato: 1 },
  '3-4': { tipo: 'fato', fato: 2 },
  '2-5': { tipo: 'acao' },
};
const celulas: Celula[] = [];
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 6; c++) {
    if (r === 0 && (c === 1 || c === 2)) continue; // o título ocupa três colunas
    celulas.push({ r, c, ...(CORES[`${r}-${c}`] ?? { tipo: 'foto' }) });
  }
}

/** Uma foto cortada em blocos: o classificador de cartões, que levava um dado a cada setor. */
export default function UmDado() {
  const f = fotos.classificador;
  const estilo = { '--img': `url(${f.src})`, '--ratio': f.width / f.height } as CSSProperties;

  return (
    <section className={styles.secao} aria-labelledby="titulo-umdado">
      <figure className={styles.figura}>
        <div className={styles.tabuleiro} style={estilo}>
          {celulas.map((x) => {
            const pos = { '--r': x.r, '--c': x.c } as CSSProperties;
            if (x.tipo === 'foto') return <span key={`${x.r}-${x.c}`} className={`reveal ${styles.pedaco}`} style={pos} aria-hidden="true" />;
            if (x.tipo === 'titulo') return <h2 key="t" id="titulo-umdado" className={`reveal ${styles.cor} ${styles.titulo}`}>{umDado.titulo}</h2>;
            if (x.tipo === 'acao') return <div key="a" className={`reveal ${styles.cor} ${styles.acao}`}><a className="button button-light" href="#projetos">{umDado.acao}</a></div>;
            return <p key={`f${x.fato}`} className={`reveal ${styles.cor} ${styles.fato}`} data-tom={x.fato}>{umDado.fatos[x.fato!]}</p>;
          })}
        </div>
        {/* no celular a foto aparece inteira, com os mesmos blocos abaixo */}
        <div className={styles.celular}>
          <img src={f.src} srcSet={f.srcSet} sizes="100vw" width={f.width} height={f.height} alt="" loading="lazy" decoding="async" />
          <div className={styles.blocos}>
            <p className={`${styles.cor} ${styles.titulo}`} aria-hidden="true">{umDado.titulo}</p>
            {umDado.fatos.map((t, i) => <p key={t} className={`${styles.cor} ${styles.fato}`} data-tom={i}>{t}</p>)}
            <div className={`${styles.cor} ${styles.acao}`}><a className="button button-light" href="#projetos">{umDado.acao}</a></div>
          </div>
        </div>
        <figcaption className={styles.legenda}>
          <span className="sr-only">{f.alt}. </span>{umDado.legenda}
        </figcaption>
      </figure>
    </section>
  );
}
