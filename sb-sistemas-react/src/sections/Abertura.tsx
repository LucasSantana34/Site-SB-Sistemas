import { useEffect, useRef, useState } from 'react';
import { abertura, pedido, setores } from '../data/pagina';
import { fotos } from '../data/fotos';
import { useOpenContact } from '../context/ContactDialogContext';
import { prefersReducedMotion } from '../lib/motion';
import styles from './Abertura.module.css';

/** Intervalo entre um setor e o próximo na demonstração. */
const PASSO_MS = prefersReducedMotion ? 150 : 420;
const fmt = (ms: number) => `+${(ms / 1000).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;

/**
 * Abertura em quadro: faixa com o nome, trilho de fatos à esquerda, a foto central
 * com a frase e, à direita, os setores do escuro ao claro terminando na ação.
 */
export default function Abertura() {
  const openContact = useOpenContact();
  // -1 = parado; 0..4 = último setor que já recebeu o pedido
  const [passo, setPasso] = useState(-1);
  const [rodando, setRodando] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const lancar = () => {
    timers.current.forEach(clearTimeout);
    setPasso(-1);
    setRodando(true);
    timers.current = setores.map((_, i) =>
      window.setTimeout(() => {
        setPasso(i);
        if (i === setores.length - 1) setRodando(false);
      }, PASSO_MS * (i + 1)),
    );
  };
  const concluido = passo === setores.length - 1;
  const f = fotos.perfuradora;
  const c = fotos.cartao;

  return (
    <section id="inicio" className={`board ${styles.abertura}`} aria-labelledby="titulo-inicio">
      <div className={`tile tile-navy ${styles.faixa}`}>
        <h1 id="titulo-inicio" className={styles.nome}>
          SB Sistemas<span className="sr-only"> — sistemas e softwares integrados sob medida</span>
        </h1>
      </div>

      <div className={styles.trilhoEsq}>
        <div className={`tile tile-media ${styles.fotoCartao}`}>
          <img src={c.src} srcSet={c.srcSet} sizes="(max-width: 37.5em) 100vw, (max-width: 64em) 50vw, 25vw" width={c.width} height={c.height} alt={c.alt} loading="lazy" decoding="async" />
        </div>
        <ul className={`tile reveal ${styles.fatos}`}>
          {abertura.fatos.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </div>

      <div className={styles.centro}>
        <div className={`tile tile-media ${styles.foto}`}>
          <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 37.5em) 100vw, (max-width: 64em) 58vw, 50vw" width={f.width} height={f.height} alt={f.alt} fetchPriority="high" />
        </div>
        <div className={`tile ${styles.frase}`}>
          <p>{abertura.frase}</p>
          <div className={styles.demo}>
            <button className="button" onClick={lancar} disabled={rodando} aria-describedby="pedido-rotulo">
              {concluido ? 'Lançar de novo' : 'Lançar um pedido de exemplo'}
            </button>
            <span id="pedido-rotulo" className={styles.rotulo}>{pedido.rotulo}</span>
          </div>
          <p className="sr-only" role="status">
            {concluido ? `Pedido de exemplo lançado uma vez e atualizado nos ${setores.length} setores.` : ''}
          </p>
        </div>
      </div>

      <ol className={styles.trilhoDir} aria-label="Setores da empresa">
        {setores.map((s, i) => (
          <li key={s.nome} className={`tile reveal ${styles.setor}`} data-tom={i} data-feito={i <= passo || undefined}>
            <span className={styles.setorNome}>
              {s.nome}
              {i <= passo && <span className={styles.tempo}>{fmt(PASSO_MS * (i + 1))}</span>}
            </span>
            <span key={i <= passo ? 'depois' : 'antes'} className={styles.setorValor}>{i <= passo ? s.depois : s.antes}</span>
          </li>
        ))}
        <li className={`tile tile-accent reveal ${styles.acao}`}>
          <button className="button button-light" onClick={openContact}>Fale com um especialista</button>
        </li>
      </ol>
    </section>
  );
}
