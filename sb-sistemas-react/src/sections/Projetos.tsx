import { useState } from 'react';
import { segmentos, type Segmento } from '../data/pagina';
import { projetos } from '../data/projetos';
import FragmentoUI from '../components/ui/Fragmentos';
import styles from './Projetos.module.css';

type Filtro = Segmento | 'Todos';
const FILTROS: Filtro[] = ['Todos', ...segmentos];

/** Uma faixa de telas por projeto; o trilho à esquerda fica fixo com o nome da seção e os filtros. */
export default function Projetos() {
  const [filtro, setFiltro] = useState<Filtro>('Todos');
  const [mexeu, setMexeu] = useState(false);
  const lista = projetos.filter((p) => filtro === 'Todos' || p.segmento === filtro);
  const aviso = mexeu ? `${lista.length} ${lista.length === 1 ? 'projeto' : 'projetos'}${filtro === 'Todos' ? '' : ` de ${filtro}`}` : '';

  return (
    <section id="projetos" className={`board ${styles.secao}`} aria-labelledby="titulo-projetos">
      <div className={styles.trilho}>
        <h2 id="titulo-projetos" className={styles.titulo}>Projetos</h2>
        <div className={styles.filtros} role="group" aria-label="Filtrar por segmento">
          {FILTROS.map((f) => (
            <button key={f} aria-pressed={filtro === f} onClick={() => { setFiltro(f); setMexeu(true); }}>{f}</button>
          ))}
        </div>
        <p className={styles.nota}>Projetos e telas de exemplo, com dados fictícios.</p>
        <p className="sr-only" role="status">{aviso}</p>
      </div>
      <ul className={styles.lista}>
        {lista.map((p) => (
          <li key={p.nome} className={`reveal ${styles.projeto}`}>
            <div className={styles.faixa} tabIndex={0} role="group" aria-label={`Telas do projeto ${p.nome}`}>
              {p.telas.map((t, i) => <FragmentoUI key={i} f={t} />)}
            </div>
            <p className={styles.legenda}>
              <span className={styles.nome}>{p.nome}</span>
              <span>{p.descritor}</span>
              <span>{p.segmento} · exemplo</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
