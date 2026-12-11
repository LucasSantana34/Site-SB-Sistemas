import { useRef, useState } from 'react';
import { Icon } from './Icon';
import { pageScrollProgress, useScrollFrame } from '../hooks/useScrollFrame';
import { prefersReducedMotion } from '../lib/motion';

const RING = 132; // perímetro do anel (2π·21)

/** Botão "voltar ao topo" com anel de progresso da leitura. */
export default function ToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useScrollFrame(() => {
    setShow(window.scrollY > 600);
    if (ring.current) ring.current.style.strokeDashoffset = String(RING - RING * pageScrollProgress());
  });

  return (
    <button
      className={`to-top${show ? ' show' : ''}`}
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
    >
      <svg className="ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" />
        <circle id="ringFill" ref={ring} cx="24" cy="24" r="21" />
      </svg>
      <Icon name="arrow" />
    </button>
  );
}
