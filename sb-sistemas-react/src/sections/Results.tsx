import SectionHead from '../components/SectionHead';
import { results } from '../data/content';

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
          <table>
            <thead><tr><th>Resultado</th><th>Como chegamos lá</th><th>O que você percebe</th></tr></thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.result}><td>{r.result}</td><td>{r.how}</td><td>{r.perceived}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
