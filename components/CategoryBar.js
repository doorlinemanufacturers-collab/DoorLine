import Link from 'next/link';
import { getContent } from '@/lib/store';
import { catsOf } from '@/lib/linkMap';
import { catSlug } from '@/lib/categories';

// Store-style "All categories" bar: one link per keyword page, so every page passes authority to the others.
export default async function CategoryBar({ current }) {
  const c = await getContent();
  const anod = (c.services || []).find((x) => /anodiz/i.test(x.title));
  const main = [
    ['Glass Door Handles', '/glass-door-handles'],
    ['Door Handles', '/door-handles'],
    ['Steel Handles', '/steel-handles'],
    ['Door Hinges', '/door-hinges'],
    ...(catsOf(c.products).includes('Door Handles') ? [['Aluminium Door Handles', `/collections/${catSlug('Door Handles')}`]] : []),
    ...(anod ? [['Anodizing in Lahore, Pakistan', `/services/${anod.slug}`]] : []),
  ];
  return (
    <nav aria-label="All categories" className="catbar">
      <div className="chips">
        {main.map(([label, href]) => <Link key={href} href={href} className={`chip${current === href ? ' on' : ''}`} aria-current={current === href ? 'page' : undefined}>{label}</Link>)}
      </div>
    </nav>
  );
}
