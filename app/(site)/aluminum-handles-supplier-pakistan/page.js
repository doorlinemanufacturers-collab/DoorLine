import Link from 'next/link';
import { getContent } from '@/lib/store';
import { siteUrl, jsonLd, businessRef } from '@/lib/site';
import { relatedGroups } from '@/lib/linkMap';
import { AP } from '@/lib/answerPage';
import Crumbs from '@/components/Crumbs';
import RelatedLinks from '@/components/RelatedLinks';

export const metadata = {
  title: { absolute: AP.title },
  description: AP.description,
  alternates: { canonical: AP.path },
  openGraph: { title: AP.title, description: AP.description, url: AP.path, type: 'article', modifiedTime: AP.updated, images: ['/images/og-default.jpg'] },
};

const Table = ({ t }) => (
  <div style={{ overflowX: 'auto' }}>
    <table className="cmp">
      <thead><tr>{t.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
      <tbody>{t.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
    </table>
  </div>
);

export default async function Page() {
  const c = await getContent();
  const base = siteUrl();
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: AP.h1, description: AP.description, inLanguage: 'en-PK',
      datePublished: AP.updated, dateModified: AP.updated, mainEntityOfPage: `${base}${AP.path}`,
      author: { '@type': 'Organization', name: c.site.name, url: base }, publisher: businessRef(c.site), about: { '@id': `${base}/#business` },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: AP.sections.map((s) => ({ '@type': 'Question', name: s.q, acceptedAnswer: { '@type': 'Answer', text: s.a } })),
    },
  ];
  return (
    <>
      <section className="section">
        <div className="container narrow">
          <Crumbs items={[{ name: 'Aluminum Handles Supplier in Pakistan' }]} />
          <h1 className="h1s">{AP.h1}</h1>
          <div className="qa" role="note"><p>{AP.answer}</p></div>
          <p className="muted" style={{ margin: '6px 0 14px' }}>Updated December 2026 · By {c.site.name}, Lahore, Pakistan</p>
          <div className="box" style={{ margin: '0 0 22px' }}><p style={{ margin: 0 }}><strong>{AP.fact}</strong></p></div>
          {AP.sections.map((s) => {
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
          <p><Link className="btn" href="/contact">Contact the Manufacturer</Link></p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      </section>
      <RelatedLinks groups={relatedGroups(AP.path, ['handles', 'finishing', 'manufacturer', 'hardware'])} />
    </>
  );
}
