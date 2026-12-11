import { contato, nav } from '../data/pagina';
import { fotos } from '../data/fotos';
import styles from './Rodape.module.css';

const LETRAS = 'SBSISTEMAS'.split('');
// alturas variadas (60–100%) e cores da paleta; a base das letras fica alinhada
const ALTURAS = [100, 82, 64, 90, 74, 100, 68, 86, 78, 95];
// só tons claros o bastante para a letra vazada (no azul-marinho do fundo) continuar legível
const TONS = ['var(--n5)', 'var(--accent)', 'var(--n4)', 'var(--n5)', 'var(--accent)', 'var(--n5)', 'var(--n4)', 'var(--accent)', 'var(--n5)', 'var(--n4)'];

/** Fechamento da página: a marca construída em blocos, links, contato e créditos das fotos. */
export default function Rodape() {
  return (
    <footer className={styles.rodape}>
      <p className="sr-only">SB Sistemas</p>
      <div className={styles.marca} aria-hidden="true">
        {LETRAS.map((l, i) => (
          <span key={i} className="reveal" style={{ height: `${ALTURAS[i]}%`, background: TONS[i] }} data-espaco={i === 2 || undefined}>{l}</span>
        ))}
      </div>

      <div className={styles.colunas}>
        <nav aria-labelledby="rod-nav">
          <p id="rod-nav" className={styles.grupo}>Página</p>
          <ul>
            <li><a href="#inicio">Início</a></li>
            {nav.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <div className={styles.contato}>
          <p className={styles.grupo}>Contato</p>
          <address>
            <span>{contato.endereco}</span>
            <a href={contato.telefone.href}>{contato.telefone.label}</a>
            <a href={`mailto:${contato.email}`}>{contato.email}</a>
          </address>
        </div>
      </div>

      <div className={styles.creditos}>
        <p className={styles.grupo}>Fotografias de arquivo, em domínio público</p>
        <ul>
          {Object.values(fotos).map((f) => (
            <li key={f.fonte}><a href={f.fonte} rel="noopener" target="_blank">{f.credito}</a></li>
          ))}
        </ul>
      </div>

      <div className={styles.base}>
        <span>© {new Date().getFullYear()} SB Sistemas. Todos os direitos reservados.</span>
        <a className="button button-small button-light" href="#inicio">Voltar ao topo</a>
      </div>
    </footer>
  );
}
