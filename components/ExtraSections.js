import { EXTRA } from '@/lib/extra';
import { makeLinker } from '@/lib/linkMap';

// Extra helpful sections shown below the existing page content (text lives in lib/extra.js).
export default function ExtraSections({ path }) {
  const x = EXTRA[path];
  if (!x) return null;
  const linker = makeLinker(path, 5, 2);
  return (
    <section className="section alt">
      <div className="container narrow">
        {x.map((s) => (
          <div key={s.h} style={{ marginBottom: 26 }}>
            <h2>{s.h}</h2>
            {(s.p || []).map((t, i) => <p key={i} className="pre">{linker.render(t)}</p>)}
            {s.list && <ul className="ticks">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            {s.qa && s.qa.map((q) => (<div key={q.q}><h3>{q.q}</h3><p className="pre">{q.a}</p></div>))}
          </div>
        ))}
      </div>
    </section>
  );
}
