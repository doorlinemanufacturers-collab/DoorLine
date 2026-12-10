import { redisCmd, redisReady } from '@/lib/redis';

export async function GET(_req, { params }) {
  const id = String(params.id || '').replace(/[^a-zA-Z0-9]/g, '');
  if (!id || !redisReady()) return new Response('Not found', { status: 404 });
  try {
    const raw = await redisCmd(['GET', `doorline_img_${id}`]);
    if (!raw) return new Response('Not found', { status: 404 });
    const { t, b } = JSON.parse(raw);
    const okType = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'].includes(t) ? t : 'application/octet-stream';
    return new Response(Buffer.from(b, 'base64'), { headers: { 'Content-Type': okType, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox" } });
  } catch {
    return new Response('Error', { status: 500 });
  }
}
