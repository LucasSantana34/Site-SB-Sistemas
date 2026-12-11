import { useEffect, useRef } from 'react';
import { Icon } from '../components/Icon';
import { useOpenContact } from '../context/ContactDialogContext';
import { useMagnetic } from '../hooks/useMagnetic';
import { pointerEffectsEnabled } from '../lib/motion';

export default function Cta() {
  const openContact = useOpenContact();
  const btn = useMagnetic<HTMLButtonElement>();
  const box = useRef<HTMLDivElement>(null);

  // Brilho acompanha o mouse
  useEffect(() => {
    const el = box.current;
    if (!el || !pointerEffectsEnabled) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--cx', `${(e.clientX - r.left - (r.width - 90)) * 0.35}px`);
      el.style.setProperty('--cy', `${(e.clientY - r.top - 30) * 0.35}px`);
    };
    const leave = () => {
      el.style.setProperty('--cx', '0px');
      el.style.setProperty('--cy', '0px');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="cta">
      <div className="wrap">
        <div className="cta-box reveal" data-reveal="zoom" ref={box}>
          <div>
            <h2>Vamos conversar sobre o seu sistema?</h2>
            <p>Conte o desafio da sua operação e vamos avaliar juntos a melhor solução.</p>
          </div>
          <button ref={btn} className="btn p lg" onClick={openContact}>Fale com um especialista <Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  );
}
