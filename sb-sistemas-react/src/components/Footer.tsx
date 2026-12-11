import Brand from './Brand';
import { Icon } from './Icon';
import { contact } from '../data/content';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <Brand />
            <p>Sistemas e softwares integrados para a sua operação.</p>
          </div>
          <div role="group" aria-labelledby="rod-empresa">
            <p className="group-title" id="rod-empresa">Empresa</p>
            <a href="#inicio">Início</a><a href="#processo">Processo</a><a href="#cases">Cases</a><a href="#tecnologias">Tecnologias</a><a href="#faq">Dúvidas</a>
          </div>
          <div role="group" aria-labelledby="rod-solucoes">
            <p className="group-title" id="rod-solucoes">Soluções</p>
            <a href="#desafios">Sistemas sob medida</a><a href="#desafios">Integração</a><a href="#desafios">Automação</a>
          </div>
          <div className="contact" role="group" aria-labelledby="rod-contato">
            <p className="group-title" id="rod-contato">Contato</p>
            <p><Icon name="pin" />{contact.address}</p>
            <p><Icon name="phone" /><a href={contact.phone.href}>{contact.phone.label}</a></p>
            <p><Icon name="mail" /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} SB Sistemas. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
