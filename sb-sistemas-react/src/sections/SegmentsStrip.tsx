import { segments } from '../data/content';

export default function SegmentsStrip() {
  // A lista é duplicada para o letreiro rolar sem emenda
  const items = [...segments, ...segments];
  return (
    <div className="strip">
      <p>Atendemos empresas de diferentes setores</p>
      <div className="marquee">
        <div className="track" aria-hidden="true">
          {items.map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </div>
  );
}
