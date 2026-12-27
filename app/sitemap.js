import { getContent } from '@/lib/store';
import { siteUrl } from '@/lib/site';

export default async function sitemap() {
  const { products, services, guides, blogs, updatedAt } = await getContent();
  const base = siteUrl();
  const stamp = new Date(updatedAt || '2026-10-30');
  const pages = ['', '/glass-door-handles', '/door-handles', '/steel-handles', '/door-hinges', '/wardrobe-handles', '/drawer-handles', '/aluminum-handles-supplier-pakistan', '/anodizing-in-lahore', '/anodizing-in-pakistan', '/aluminium-anodizing-process-and-colours', '/aluminum-handles', '/aluminum-hardware', '/services', '/guides', '/delivery-across-pakistan', '/about', '/faq', '/contact'].map((p) => ({ url: `${base}${p}`, lastModified: stamp, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.9 }));
  const cityUrls = ['pakistan', 'lahore', 'karachi', 'islamabad', 'rawalpindi', 'faisalabad', 'multan', 'hyderabad', 'peshawar', 'quetta', 'sialkot', 'gujranwala'].map((c) => ({ url: `${base}/aluminium-handles-manufacturer/${c}`, lastModified: stamp, changeFrequency: 'monthly', priority: 0.7 }));
  const slug = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const catUrls = [...new Set(products.map((p) => p.category).filter(Boolean))].map((c) => ({ url: `${base}/collections/aluminum-${slug(c)}-lahore`, lastModified: stamp, changeFrequency: 'weekly', priority: 0.95 }));
  const guideUrls = guides.map((g) => ({ url: `${base}/guides/${g.slug}`, lastModified: stamp, changeFrequency: 'monthly', priority: 0.6 }));
  const blogUrls = [{ url: `${base}/blog`, lastModified: stamp, changeFrequency: 'weekly', priority: 0.6 }, ...(blogs || []).filter((b) => b && b.slug && b.title && b.published !== false).map((b) => ({ url: `${base}/blog/${b.slug}`, lastModified: new Date(b.updated || b.date || stamp), changeFrequency: 'monthly', priority: 0.6 }))];
  return [...pages, ...catUrls, ...guideUrls, ...blogUrls, ...cityUrls, ...services.map((x) => ({ url: `${base}/services/${x.slug}`, lastModified: stamp, changeFrequency: 'monthly', priority: 0.9 })), ...products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: stamp, changeFrequency: 'monthly', priority: 0.8 }))];
}
