import styles from './Marca.module.css';

/** Logo da SB: quadrado azul-marinho com o ponto laranja, seguido do nome. */
export default function Marca({ label }: { label?: string }) {
  return (
    <a className={styles.marca} href="#inicio" aria-label={label}>
      <span className={styles.logo} aria-hidden="true"><span /></span>
      <span className={styles.nome}><strong>SB</strong> Sistemas</span>
    </a>
  );
}
