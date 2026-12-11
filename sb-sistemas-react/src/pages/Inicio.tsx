import Cabecalho from '../components/Cabecalho';
import Abertura from '../sections/Abertura';

/** Página inicial redesenhada (direção "quadro de blocos"). */
export default function Inicio() {
  return (
    <div className="pagina">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Abertura />
      </main>
    </div>
  );
}
