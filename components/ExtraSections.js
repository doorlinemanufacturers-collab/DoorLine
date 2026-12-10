import Link from 'next/link';
import { EXTRA, FAQS } from '@/lib/extra';
import { makeLinker } from '@/lib/linkMap';
import FAQ from '@/components/FAQ';

// Extra helpful sections shown below the existing page content (text lives in lib/extra.js).
export default function ExtraSections({ path }) {
  const x = EXTRA[path];
  const f = FAQS[path];
  if (!x && !f) return null;
  const linker = makeLinker(path, 5, 2);
  return (
    <section className="section alt">
      <div className="container narrow">
        {(x || []).map((s) => (
          <div key={s.h} style={{ marginBottom: 26 }}>
            <h2>{s.h}</h2>
            {(s.p || []).map((t, i) => <p key={i} className="pre">{linker.render(t)}</p>)}
            {s.chips && (
              <div className="chips" style={{ marginBottom: 10 }}>
                {s.chips.map((c) => (c.href ? <Link key={c.label} href={c.href} className="chip">{c.label}</Link> : <span key={c.label} className="chip">{c.label}</span>))}
              </div>
            )}
            {s.table && (
              <div style={{ overflowX: 'auto' }}>
                <table className="cmp">
                  <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                </table>
              </div>
            )}
            {s.list && <ul className="ticks">{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            {s.qa && s.qa.map((q) => (<div key={q.q}><h3>{q.q}</h3><p className="pre">{q.a}</p></div>))}
          </div>
        ))}
        {f && (<><h2>Frequently Asked Questions</h2><FAQ faqs={f} /></>)}
      </div>
    </section>
  );
}
