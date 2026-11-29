import Link from 'next/link';
import { getContent } from '@/lib/store';
import { siteUrl, jsonLd } from '@/lib/site';
import { publishedBlogs, fmtDate } from '@/lib/blog';
import { relatedGroups } from '@/lib/linkMap';
import Crumbs from '@/components/Crumbs';
import RelatedLinks from '@/components/RelatedLinks';

export const metadata = {
  title: { absolute: 'Blog: Door Handles & Anodizing Tips | Lahore, Pakistan' },
  description: 'Practical articles on glass door handles, steel and aluminium handles, hinges and anodizing from DoorLine Manufacturers, Lahore, Pakistan.',
  alternates: { canonical: '/blog' },
};

export default async function Blog() {
  const c = await getContent();
  const posts = publishedBlogs(c);
  const base = siteUrl();
  const ld = {
    '@context': 'https://schema.org', '@type': 'Blog', '@id': `${base}/blog#blog`, url: `${base}/blog`, name: `${c.site.name} Blog`, inLanguage: 'en-PK',
    publisher: { '@id': `${base}/#business` },
    blogPost: posts.slice(0, 20).map((b) => ({ '@type': 'BlogPosting', headline: b.title, url: `${base}/blog/${b.slug}`, datePublished: b.date })),
  };
  return (
    <>
      <section className="section">
        <div className="container">
          <Crumbs items={[{ name: 'Blog' }]} />
          <h1 className="h1s">DoorLine Blog: Door Handles, Hinges & Anodizing Tips</h1>
          <p className="lead">Practical advice from DoorLine Manufacturers, a manufacturer in Lahore, Pakistan. Measuring, choosing and ordering handles, hinges and anodizing without mistakes.</p>
          {posts.length === 0 && <p className="muted">New articles are coming soon.</p>}
          <div className="grid" style={{ marginTop: 18 }}>
            {posts.map((b) => (
              <article className="card" key={b.slug}>
                <Link href={`/blog/${b.slug}`}>
                  {b.image && <img src={b.image} alt={b.imageAlt || b.title} width="640" height="400" loading="lazy" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px 12px 0 0' }} />}
                  <div className="cardbody">
                    <span className="cat">{b.category || 'Blog'}{b.date ? ` · ${fmtDate(b.date)}` : ''}</span>
                    <h3>{b.title}</h3>
                    <p className="muted">{b.description}</p>
                    <span className="link">Read article</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      </section>
      <RelatedLinks groups={relatedGroups('/blog')} />
    </>
  );
}
