import { segments } from '../data/content';

export default function SegmentsStrip() {
  // A lista é duplicada para o letreiro rolar sem emenda
  const items = [...segments, ...segments];
  return (
    <div className="strip">
      <p>Atendemos empresas de diferentes setores</p>
      {/* o letreiro é decorativo e duplicado; o leitor de tela recebe a lista uma vez só */}
      <ul className="sr-only">
        {segments.map((s) => <li key={s}>{s}</li>)}
      </ul>
      <div className="marquee">
        <div className="track" aria-hidden="true">
          {items.map((s, i) => <span key={i}>{s}</span>)}
        </div>
      </div>
    </div>
  );
}
