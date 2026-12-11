import Cabecalho from '../components/Cabecalho';
import Rodape from '../components/Rodape';
import Abertura from '../sections/Abertura';
import Problema from '../sections/Problema';
import Faixa from '../sections/Faixa';
import Processo from '../sections/Processo';
import UmDado from '../sections/UmDado';
import Projetos from '../sections/Projetos';
import Duvidas from '../sections/Duvidas';
import Chamada from '../sections/Chamada';

/** Página inicial redesenhada (direção "quadro de blocos"). */
export default function Inicio() {
  return (
    <div className="pagina">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Abertura />
        <Problema />
        <Faixa />
        <Processo />
        <UmDado />
        <Projetos />
        <Duvidas />
        <Chamada />
      </main>
      <Rodape />
    </div>
  );
}
