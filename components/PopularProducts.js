import Link from 'next/link';
import { getContent } from '@/lib/store';

// Site-wide links to the main product pages (gives product pages authority from every page).
export default async function PopularProducts({ limit = 10 }) {
  const { products } = await getContent();
  const list = (products || []).filter((p) => p && p.slug && p.name).slice(0, limit);
  if (!list.length) return null;
  return (
    <nav aria-label="Popular products" className="popsearch">
      <h2 className="poptitle">Popular Products</h2>
      <div className="chips">{list.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} className="chip">{`${p.name} ${p.model || ''}`.trim()}</Link>)}</div>
    </nav>
  );
}
