import Link from 'next/link';
import { getContent } from '@/lib/store';
import { siteUrl, jsonLd, businessRef } from '@/lib/site';
import { relatedGroups } from '@/lib/linkMap';
import Crumbs from './Crumbs';
import RelatedLinks from './RelatedLinks';
import LocationBlock from './LocationBlock';

const Table = ({ t }) => (
  <div style={{ overflowX: 'auto' }}>
    <table className="cmp">
      <thead><tr>{t.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{t.rows.map((r) => <tr key={r[0] + r[1]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
    </table>
  </div>
);

// Answer-first page: question H1, 60-70 word answer, unique fact, question headings with a 2-line answer first.
export default async function AnswerPageView({ cfg, updated = '2026-12-11' }) {
  const c = await getContent();
  const base = siteUrl();
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: cfg.h1, description: cfg.description, inLanguage: 'en-PK', datePublished: updated, dateModified: updated, mainEntityOfPage: `${base}${cfg.path}`, author: { '@type': 'Organization', name: c.site.name, url: base }, publisher: businessRef(c.site), about: { '@id': `${base}/#business` } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: cfg.sections.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })) },
  ];
  return (
    <>
      <section className="section">
        <div className="container narrow">
          <Crumbs items={[{ name: cfg.crumb }]} />
          <h1 className="h1s">{cfg.h1}</h1>
          <div className="qa" role="note"><p>{cfg.answer}</p></div>
          <p className="muted" style={{ margin: '6px 0 14px' }}>Updated December 2026 · By {c.site.name}, Lahore, Pakistan</p>
          <div className="box" style={{ margin: '0 0 22px' }}><p style={{ margin: 0 }}><strong>{cfg.fact}</strong></p></div>
          {cfg.sections.map((s) => {
            const H = s.level === 3 ? 'h3' : 'h2';
            return (
              <div key={s.q} style={{ marginBottom: 26 }}>
                <H style={{ marginTop: s.level === 3 ? 6 : 18 }}>{s.q}</H>
                <p className="pre"><strong>{s.a}</strong></p>
                {s.table && <Table t={s.table} />}
                {s.bullets && <ul className="ticks">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                {(s.body || []).map((t, i) => <p key={i} className="pre">{t}</p>)}
              </div>
            );
          })}
          <p><Link className="btn" href="/contact">Get an Anodizing Quote</Link></p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      </section>
      {cfg.showMap && <LocationBlock site={c.site} heading="Our Anodizing Plant Location in Lahore, Pakistan" />}
      <RelatedLinks groups={relatedGroups(cfg.path, ['finishing', 'handles', 'manufacturer', 'hardware'])} />
    </>
  );
}
