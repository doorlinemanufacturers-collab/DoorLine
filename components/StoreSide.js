import Link from 'next/link';
import { getContent } from '@/lib/store';
import { catsOf } from '@/lib/linkMap';
import { catSlug } from '@/lib/categories';
import { waLink } from '@/lib/site';

// Left "All Categories" box (desktop), like the Khas / Anwer hardware stores. Every link shares authority with a keyword page.
export default async function StoreSide({ current }) {
  const c = await getContent();
  const site = c.site;
  const n = (re) => (c.products || []).filter((p) => re.test(`${p.name} ${p.model} ${p.category} ${p.slug}`)).length;
  const anod = (c.services || []).find((x) => /anodiz/i.test(x.title));
  const rows = [
    ['Glass Door Handles', '/glass-door-handles', n(/glass/i)],
    ['Door Handles', '/door-handles', n(/hand(le|el)/i)],
    ['Steel Handles', '/steel-handles', n(/steel|stainless|\bss\b/i)],
    ['Door Hinges', '/door-hinges', n(/hinge|kabza|qabza|kabja/i)],
    ...(catsOf(c.products).includes('Door Handles') ? [['Aluminium Door Handles', `/collections/${catSlug('Door Handles')}`, n(/alumin/i)]] : []),
    ...(anod ? [['Anodizing in Lahore, Pakistan', `/services/${anod.slug}`, null]] : []),
  ];
  const tel = String(site.phone || '').replace(/[^\d+]/g, '');
  return (
    <aside className="storeside onlydesk" aria-label="All categories">
      <div className="sidebox">
        <h2>All Categories</h2>
        <ul>{rows.map(([label, href, count]) => (
          <li key={href}><Link href={href} className={current === href ? 'on' : ''} aria-current={current === href ? 'page' : undefined}><span>{label}</span>{count ? <small>{count}</small> : null}</Link></li>
        ))}</ul>
      </div>
      <div className="sidebox">
        <h3>Need a rate?</h3>
        <p className="muted" style={{ margin: '0 0 10px' }}>Call or message the manufacturer in Lahore, Pakistan.</p>
        <p style={{ margin: '0 0 8px' }}><a className="btn btn-sm" href={`tel:${tel}`}>Call Now</a></p>
        <p style={{ margin: 0 }}><a className="btn btn-outline btn-sm" href={waLink(site.whatsapp, 'Assalam o Alaikum, I need wholesale rates.')} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
      </div>
    </aside>
  );
}
