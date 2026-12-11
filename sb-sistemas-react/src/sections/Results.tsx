import SectionHead from '../components/SectionHead';
import { results } from '../data/content';

const COLS = ['Resultado', 'Como chegamos lá', 'O que você percebe'];

export default function Results() {
  return (
    <section id="resultados">
      <div className="wrap">
        <SectionHead
          tag="Resultados"
          title="Sistemas com impacto direto na operação"
          lead="O que costuma mudar quando os processos passam a rodar em um sistema integrado."
        />
        <div className="wide reveal" data-reveal="zoom">
          {/* Papéis explícitos: no celular as linhas viram blocos e o display:block tiraria a semântica de tabela */}
          <table role="table">
            <thead role="rowgroup"><tr role="row">{COLS.map((c) => <th key={c} role="columnheader">{c}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {results.map((r) => (
                <tr key={r.result} role="row">
                  <td role="cell" data-label={COLS[0]}>{r.result}</td>
                  <td role="cell" data-label={COLS[1]}>{r.how}</td>
                  <td role="cell" data-label={COLS[2]}>{r.perceived}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
