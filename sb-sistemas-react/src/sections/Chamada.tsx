import { chamada, contato } from '../data/pagina';
import { fotos } from '../data/fotos';
import { useOpenContact } from '../context/ContactDialogContext';
import styles from './Chamada.module.css';

/** Fechamento: o bloco de ação ao centro, entre uma foto e um campo de cor que saem pelas bordas. */
export default function Chamada() {
  const openContact = useOpenContact();
  const f = fotos.embalagem;
  return (
    <section className={`board ${styles.linha}`} aria-labelledby="titulo-chamada">
      <div className={`tile tile-media reveal ${styles.lado} ${styles.esq}`}>
        <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 64em) 50vw, 17vw" width={f.width} height={f.height} alt="" loading="lazy" decoding="async" />
      </div>
      <div className={`tile tile-accent reveal ${styles.centro}`}>
        <div className={styles.texto}>
          <h2 id="titulo-chamada">{chamada.titulo}</h2>
          <p>{chamada.apoio}</p>
          <button className="button button-light" onClick={openContact}>{chamada.acao}</button>
        </div>
        <div className={styles.direto}>
          <p className={styles.rotulo}>Ou fale direto</p>
          <a href={`mailto:${contato.email}`}>{contato.email}</a>
          <a href={contato.telefone.href}>{contato.telefone.label}</a>
        </div>
      </div>
      <div className={`tile tile-navy reveal ${styles.lado} ${styles.dir}`} aria-hidden="true" />
    </section>
  );
}
