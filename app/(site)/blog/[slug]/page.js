import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/store';
import { siteUrl, waLink, jsonLd, businessRef } from '@/lib/site';
import { relatedGroups, makeLinker, catsOf } from '@/lib/linkMap';
import { publishedBlogs, blocks, parseFaqs, wordCount, fmtDate } from '@/lib/blog';
import Crumbs from '@/components/Crumbs';
import QuickAnswer from '@/components/QuickAnswer';
import FAQ from '@/components/FAQ';
import RelatedLinks from '@/components/RelatedLinks';

async function find(slug) {
  const c = await getContent();
  const all = publishedBlogs(c);
  return { c, all, b: all.find((x) => x.slug === slug) };
}

export async function generateMetadata({ params }) {
  const { b } = await find(params.slug);
  if (!b) return { title: 'Article not found' };
  const title = [b.metaTitle, `${b.title} | DoorLine`, b.title].find((x) => x && x.length <= 60) || b.title.slice(0, 60).replace(/\s+\S*$/, '');
  const description = String(b.description || '').slice(0, 155);
  return {
    title: { absolute: title }, description, alternates: { canonical: `/blog/${b.slug}` },
    openGraph: { title: b.title, description, url: `/blog/${b.slug}`, type: 'article', publishedTime: b.date, modifiedTime: b.updated || b.date, images: [b.image || '/images/og-default.jpg'] },
  };
}

export default async function Post({ params }) {
  const { c, all, b } = await find(params.slug);
  if (!b) notFound();
  const base = siteUrl();
  const self = `/blog/${b.slug}`;
  const linker = makeLinker(self, 7, 2, catsOf(c.products));
  const faqs = parseFaqs(b.faqText);
  const img = b.image ? (String(b.image).startsWith('http') ? b.image : `${base}${b.image}`) : `${base}/images/og-default.jpg`;
  const others = all.filter((x) => x.slug !== b.slug).slice(0, 3);
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: b.title, description: b.description, image: img,
    datePublished: b.date, dateModified: b.updated || b.date, mainEntityOfPage: `${base}${self}`, inLanguage: 'en-PK',
    wordCount: wordCount(b.body), articleSection: b.category || 'Blog',
    author: { '@type': 'Organization', name: c.site.name, url: base },
    publisher: businessRef(c.site),
  };
  return (
    <>
      <section className="section">
        <div className="container narrow">
          <Crumbs items={[{ name: 'Blog', href: '/blog' }, { name: b.title }]} />
          <h1 className="h1s">{b.title}</h1>
          <p className="muted" style={{ marginBottom: 14 }}>By {c.site.name}, manufacturer in Lahore, Pakistan{b.date ? ` · Published ${fmtDate(b.date)}` : ''}{b.updated && b.updated !== b.date ? ` · Updated ${fmtDate(b.updated)}` : ''}</p>
          {b.description && <QuickAnswer>{b.description}</QuickAnswer>}
          {b.image && <img src={b.image} alt={b.imageAlt || b.title} width="960" height="600" style={{ width: '100%', height: 'auto', borderRadius: 12, margin: '10px 0 18px' }} />}
          {blocks(b.body).map((x, i) => {
            if (x.t === 'h2') return <h2 key={i} style={{ marginTop: 24 }}>{x.x}</h2>;
            if (x.t === 'h3') return <h3 key={i} style={{ marginTop: 18 }}>{x.x}</h3>;
            if (x.t === 'ul') return <ul key={i} className="ticks">{x.x.map((li, n) => <li key={n}>{linker.render(li)}</li>)}</ul>;
            return <p key={i} className="pre">{linker.render(x.x)}</p>;
          })}
          {faqs.length > 0 && (<><h2 style={{ marginTop: 28 }}>Frequently Asked Questions</h2><FAQ faqs={faqs} /></>)}
          <div className="box" style={{ marginTop: 30 }}>
            <h3>Need help choosing?</h3>
            <p>Send us your measurements or a photo on WhatsApp and we will suggest the right handle at factory rates.</p>
            <p style={{ marginTop: 10 }}><a className="btn" href={waLink(c.site.whatsapp, `Hello, I read your article "${b.title}" and need help.`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a></p>
          </div>
          {others.length > 0 && (<><h2 style={{ marginTop: 30 }}>More Articles</h2><ul className="ticks">{others.map((x) => <li key={x.slug}><Link className="link" href={`/blog/${x.slug}`}>{x.title}</Link></li>)}</ul></>)}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      </section>
      <RelatedLinks groups={relatedGroups(self, ['handles', 'finishing', 'manufacturer', 'hardware'])} />
    </>
  );
}
