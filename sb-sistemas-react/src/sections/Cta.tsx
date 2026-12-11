import { Icon } from '../components/Icon';
import { useOpenContact } from '../context/ContactDialogContext';

export default function Cta() {
  const openContact = useOpenContact();

  return (
    <div className="cta">
      <div className="wrap">
        <div className="cta-box reveal">
          <div>
            <h2>Vamos conversar sobre o seu sistema?</h2>
            <p>Conte o desafio da sua operação e vamos avaliar juntos a melhor solução.</p>
          </div>
          <button className="btn p lg" onClick={openContact}>Fale com um especialista <Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  );
}
