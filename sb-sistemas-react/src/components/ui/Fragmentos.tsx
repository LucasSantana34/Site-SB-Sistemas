/*
 * Fragmentos de interface: pedaços reais (em HTML) de sistemas de exemplo, mostrados nos projetos.
 * Todos têm data-ui (convenção da auditoria visual: interfaces mantêm bordas e linhas próprias)
 * e altura fixa; a largura vem do conteúdo.
 */
import styles from './Fragmentos.module.css';

export type Fragmento =
  | { tipo: 'tabela'; titulo: string; colunas: string[]; linhas: (string | number)[][]; destaque?: number[] }
  | { tipo: 'alerta'; titulo: string; texto: string }
  | { tipo: 'barras'; titulo: string; unidade: string; dados: { rotulo: string; valor: number }[] }
  | { tipo: 'status'; titulo: string; passos: { nome: string; hora?: string }[] }
  | { tipo: 'busca'; consulta: string; resultados: { nome: string; detalhe: string }[] }
  | { tipo: 'indicador'; titulo: string; valor: string; detalhe: string };

const num = (v: string | number) => (typeof v === 'number' ? v.toLocaleString('pt-BR') : v);

function Barras({ titulo, unidade, dados }: Extract<Fragmento, { tipo: 'barras' }>) {
  const max = Math.max(...dados.map((d) => d.valor));
  const w = dados.length * 44;
  return (
    <>
      <p className={styles.titulo}>{titulo}</p>
      <svg className={styles.grafico} viewBox={`0 0 ${w} 104`} width={w} height={104} role="img"
        aria-label={`${titulo}: ${dados.map((d) => `${d.rotulo} ${num(d.valor)} ${unidade}`).join(', ')}`}>
        {dados.map((d, i) => {
          const h = Math.round((d.valor / max) * 74);
          return (
            <g key={d.rotulo} transform={`translate(${i * 44 + 6},0)`}>
              <text x="16" y={84 - h - 6} textAnchor="middle" className={styles.valor}>{num(d.valor)}</text>
              <rect x="2" y={84 - h} width="28" height={h} rx="2" className={styles.barra} />
              <text x="16" y="100" textAnchor="middle" className={styles.eixo}>{d.rotulo}</text>
            </g>
          );
        })}
      </svg>
    </>
  );
}

export default function FragmentoUI({ f }: { f: Fragmento }) {
  return (
    <div className={styles.frag} data-ui data-tipo={f.tipo}>
      {f.tipo === 'tabela' && (
        <>
          <p className={styles.titulo}>{f.titulo}</p>
          <table className={styles.tabela}>
            <thead><tr>{f.colunas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {f.linhas.map((l, i) => (
                <tr key={i} data-destaque={f.destaque?.includes(i) || undefined}>
                  {l.map((c, j) => <td key={j}>{num(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {f.tipo === 'alerta' && (
        <div className={styles.alerta}>
          <p className={styles.titulo}>{f.titulo}</p>
          <p>{f.texto}</p>
        </div>
      )}
      {f.tipo === 'barras' && <Barras {...f} />}
      {f.tipo === 'status' && (
        <>
          <p className={styles.titulo}>{f.titulo}</p>
          <ol className={styles.status}>
            {f.passos.map((p) => (
              <li key={p.nome} data-feito={p.hora ? true : undefined}>
                <span>{p.nome}</span><span>{p.hora ?? 'aguardando'}</span>
              </li>
            ))}
          </ol>
        </>
      )}
      {f.tipo === 'busca' && (
        <>
          <p className={styles.campo}><span className="sr-only">Busca: </span>{f.consulta}</p>
          <ul className={styles.resultados}>
            {f.resultados.map((r) => <li key={r.nome}><b>{r.nome}</b><span>{r.detalhe}</span></li>)}
          </ul>
        </>
      )}
      {f.tipo === 'indicador' && (
        <div className={styles.indicador}>
          <p className={styles.titulo}>{f.titulo}</p>
          <p className={styles.grande}>{f.valor}</p>
          <p>{f.detalhe}</p>
        </div>
      )}
    </div>
  );
}
