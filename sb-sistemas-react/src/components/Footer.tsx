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
          <div>
            <h4>Empresa</h4>
            <a href="#inicio">Início</a><a href="#processo">Processo</a><a href="#cases">Cases</a><a href="#tecnologias">Tecnologias</a><a href="#faq">Dúvidas</a>
          </div>
          <div>
            <h4>Soluções</h4>
            <a href="#desafios">Sistemas sob medida</a><a href="#desafios">Integração</a><a href="#desafios">Automação</a>
          </div>
          <div className="contact">
            <h4>Contato</h4>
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
