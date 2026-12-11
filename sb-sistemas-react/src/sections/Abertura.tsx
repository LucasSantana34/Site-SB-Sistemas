import { abertura, setores } from '../data/pagina';
import { fotos } from '../data/fotos';
import { useOpenContact } from '../context/ContactDialogContext';
import styles from './Abertura.module.css';

/**
 * Abertura em quadro: faixa com o nome, trilho de fatos à esquerda, a foto central
 * com a frase e, à direita, os setores do escuro ao claro terminando na ação.
 */
export default function Abertura() {
  const openContact = useOpenContact();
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
          <img src={c.src} width={c.width} height={c.height} alt={c.alt} />
        </div>
        <ul className={`tile ${styles.fatos}`}>
          {abertura.fatos.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </div>

      <div className={styles.centro}>
        <div className={`tile tile-media ${styles.foto}`}>
          <img src={f.src} width={f.width} height={f.height} alt={f.alt} fetchPriority="high" />
        </div>
        <div className={`tile ${styles.frase}`}>
          <p>{abertura.frase}</p>
        </div>
      </div>

      <ol className={styles.trilhoDir} aria-label="Setores da empresa">
        {setores.map((s, i) => (
          <li key={s.nome} className={`tile ${styles.setor}`} data-tom={i}>
            <span className={styles.setorNome}>{s.nome}</span>
            <span className={styles.setorValor}>{s.antes}</span>
          </li>
        ))}
        <li className={`tile tile-accent ${styles.acao}`}>
          <button className="button button-light" onClick={openContact}>Fale com um especialista</button>
        </li>
      </ol>
    </section>
  );
}
